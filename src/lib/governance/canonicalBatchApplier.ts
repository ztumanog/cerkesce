/**
 * @file src/lib/governance/canonicalBatchApplier.ts
 * @description AG-DICT-CANONICAL-SAFETY-118
 * Controlled 25–50 record batch patch applier for canonical Lexeme, Concept, Root,
 * and Morpheme JSON files. Built on top of canonicalSafeWriter.ts.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  CanonicalSafetyError,
  computeFileSha256,
  safeWriteCanonicalJson,
  validateCanonicalJsonSchema,
  type CanonicalEntityType,
} from './canonicalSafeWriter';

export const MISSING_FIELD = '__CANONICAL_MISSING_FIELD__' as const;
export const DELETE_FIELD = '__CANONICAL_DELETE_FIELD__' as const;

export const DEFAULT_RECOMMENDED_MIN_BATCH = 25;
export const DEFAULT_MAX_BATCH_SIZE = 50;

export type BatchEntityType = Exclude<CanonicalEntityType, 'generic' | 'morpheme-sources'>;

export interface FieldUpdateOp {
  path: string;
  expectedOldValue: unknown;
  newValue: unknown;
}

export interface RecordPatchOp {
  id: string;
  updates: FieldUpdateOp[];
}

export interface CanonicalBatchPlan {
  batchId: string;
  entityType: BatchEntityType;
  targetPath: string;
  owner: string;
  expectedBaseSha256?: string;
  allowedFields: string[];
  operations: RecordPatchOp[];
  maxBatchSize?: number;
  dryRun?: boolean;
  repoRoot?: string;
  lockDir?: string;
  logPath?: string;
  lockTtlMs?: number;
  requireGitHead?: boolean;
  commitMessage?: string;
  validateFn?: (data: unknown) => { valid: boolean; errors: string[] } | string[] | void;
}

export interface BatchApplyOptions {
  runValidationCommand?: { command: string; args?: string[]; cwd?: string };
}

export interface FieldDiffRecord {
  id: string;
  path: string;
  beforeValue: unknown;
  afterValue: unknown;
}

export interface BatchApplyResult {
  ok: true;
  batchId: string;
  entityType: BatchEntityType;
  dryRun: boolean;
  targetPath: string;
  shaBefore: string;
  shaAfter: string;
  appliedRecords: number;
  appliedFieldsCount: number;
  diffs: FieldDiffRecord[];
  validationPassed: boolean;
  validationOutput?: string;
  commitReady: boolean;
  scopedPaths: string[];
  suggestedCommitMessage: string;
}

export type BatchErrorCode =
  | 'EMPTY_BATCH'
  | 'BATCH_TOO_LARGE'
  | 'DUPLICATE_TARGET_ID'
  | 'DISALLOWED_FIELD'
  | 'RECORD_NOT_FOUND'
  | 'EXPECTED_VALUE_MISMATCH'
  | 'UNSUPPORTED_TARGET_SHAPE';

export class CanonicalBatchError extends Error {
  readonly code: BatchErrorCode;
  readonly details?: Record<string, unknown>;

  constructor(code: BatchErrorCode, message: string, details?: Record<string, unknown>) {
    super(`[${code}] ${message}`);
    this.name = 'CanonicalBatchError';
    this.code = code;
    this.details = details;
  }
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const objA = a as Record<string, unknown>;
  const objB = b as Record<string, unknown>;
  const keysA = Object.keys(objA).sort();
  const keysB = Object.keys(objB).sort();
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i++) {
    if (keysA[i] !== keysB[i]) return false;
    if (!deepEqual(objA[keysA[i]], objB[keysB[i]])) return false;
  }
  return true;
}

function isPlainObj(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

export function getNestedField(obj: Record<string, unknown>, dotPath: string): unknown {
  const parts = dotPath.split('.').filter(Boolean);
  let cur: unknown = obj;
  for (const part of parts) {
    if (Array.isArray(cur)) {
      const idx = Number(part);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) return MISSING_FIELD;
      cur = cur[idx];
    } else if (isPlainObj(cur)) {
      if (!Object.prototype.hasOwnProperty.call(cur, part)) return MISSING_FIELD;
      cur = cur[part];
    } else {
      return MISSING_FIELD;
    }
  }
  return cur;
}

export function setNestedField(
  obj: Record<string, unknown>,
  dotPath: string,
  value: unknown,
): void {
  const parts = dotPath.split('.').filter(Boolean);
  if (parts.length === 0) {
    throw new CanonicalBatchError('DISALLOWED_FIELD', 'Field path must not be empty.');
  }
  let cur: unknown = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    const nextPart = parts[i + 1];
    const nextIsIndex = /^\d+$/.test(nextPart);
    if (Array.isArray(cur)) {
      const idx = Number(part);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
        throw new CanonicalBatchError(
          'EXPECTED_VALUE_MISMATCH',
          `Array index out of bounds at "${dotPath}".`,
        );
      }
      cur = cur[idx];
    } else if (isPlainObj(cur)) {
      if (cur[part] === undefined || cur[part] === null) {
        if (value === DELETE_FIELD) return;
        cur[part] = nextIsIndex ? [] : {};
      }
      cur = cur[part];
    } else {
      throw new CanonicalBatchError(
        'EXPECTED_VALUE_MISMATCH',
        `Cannot traverse non-container segment "${part}" in "${dotPath}".`,
      );
    }
  }

  const leaf = parts[parts.length - 1];
  if (Array.isArray(cur)) {
    const idx = Number(leaf);
    if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
      throw new CanonicalBatchError(
        'EXPECTED_VALUE_MISMATCH',
        `Array leaf index out of bounds at "${dotPath}".`,
      );
    }
    if (value === DELETE_FIELD) {
      cur.splice(idx, 1);
    } else {
      cur[idx] = value;
    }
  } else if (isPlainObj(cur)) {
    if (value === DELETE_FIELD) {
      delete cur[leaf];
    } else {
      cur[leaf] = value;
    }
  } else {
    throw new CanonicalBatchError(
      'EXPECTED_VALUE_MISMATCH',
      `Cannot assign leaf "${leaf}" on non-container in "${dotPath}".`,
    );
  }
}

export function collectAllFieldDiffs(
  beforeObj: unknown,
  afterObj: unknown,
  prefix = '',
): Array<{ path: string; beforeValue: unknown; afterValue: unknown }> {
  if (deepEqual(beforeObj, afterObj)) return [];
  const diffs: Array<{ path: string; beforeValue: unknown; afterValue: unknown }> = [];

  if (Array.isArray(beforeObj) && Array.isArray(afterObj)) {
    if (beforeObj.length !== afterObj.length) {
      diffs.push({ path: prefix ? `${prefix}.length` : 'length', beforeValue: beforeObj.length, afterValue: afterObj.length });
    }
    const maxLen = Math.max(beforeObj.length, afterObj.length);
    for (let i = 0; i < maxLen; i++) {
      const p = prefix ? `${prefix}.${i}` : String(i);
      if (i >= beforeObj.length) {
        diffs.push({ path: p, beforeValue: MISSING_FIELD, afterValue: afterObj[i] });
      } else if (i >= afterObj.length) {
        diffs.push({ path: p, beforeValue: beforeObj[i], afterValue: MISSING_FIELD });
      } else {
        diffs.push(...collectAllFieldDiffs(beforeObj[i], afterObj[i], p));
      }
    }
    return diffs;
  }

  if (isPlainObj(beforeObj) && isPlainObj(afterObj)) {
    const keys = new Set([...Object.keys(beforeObj), ...Object.keys(afterObj)]);
    for (const key of Array.from(keys).sort()) {
      const p = prefix ? `${prefix}.${key}` : key;
      const inB = Object.prototype.hasOwnProperty.call(beforeObj, key);
      const inA = Object.prototype.hasOwnProperty.call(afterObj, key);
      if (!inB) {
        diffs.push({ path: p, beforeValue: MISSING_FIELD, afterValue: afterObj[key] });
      } else if (!inA) {
        diffs.push({ path: p, beforeValue: beforeObj[key], afterValue: MISSING_FIELD });
      } else {
        diffs.push(...collectAllFieldDiffs(beforeObj[key], afterObj[key], p));
      }
    }
    return diffs;
  }

  diffs.push({ path: prefix, beforeValue: beforeObj, afterValue: afterObj });
  return diffs;
}

function validateBatchPlan(plan: CanonicalBatchPlan): Set<string> {
  const maxBatchSize = plan.maxBatchSize ?? DEFAULT_MAX_BATCH_SIZE;
  if (!Array.isArray(plan.operations) || plan.operations.length === 0) {
    throw new CanonicalBatchError('EMPTY_BATCH', 'Batch plan contains no operations.');
  }
  if (plan.operations.length > maxBatchSize) {
    throw new CanonicalBatchError(
      'BATCH_TOO_LARGE',
      `Batch size ${plan.operations.length} exceeds limit ${maxBatchSize}. Split into 25–50 record batches.`,
      { batchSize: plan.operations.length, maxBatchSize },
    );
  }
  const allowedSet = new Set(plan.allowedFields);
  const seenIds = new Set<string>();
  for (const op of plan.operations) {
    const id = String(op.id ?? '').trim();
    if (!id) {
      throw new CanonicalBatchError('RECORD_NOT_FOUND', 'Batch operation has empty record id.');
    }
    if (seenIds.has(id)) {
      throw new CanonicalBatchError('DUPLICATE_TARGET_ID', `Duplicate target record id in batch: ${id}`);
    }
    seenIds.add(id);
    if (!Array.isArray(op.updates) || op.updates.length === 0) {
      throw new CanonicalBatchError('EMPTY_BATCH', `Record ${id} has no field updates.`);
    }
    for (const upd of op.updates) {
      if (!allowedSet.has(upd.path)) {
        throw new CanonicalBatchError(
          'DISALLOWED_FIELD',
          `Field "${upd.path}" on ${id} is not in allowedFields whitelist.`,
          { id, field: upd.path, allowedFields: plan.allowedFields },
        );
      }
    }
  }
  return allowedSet;
}

function applyPlanInMemory(
  data: unknown,
  plan: CanonicalBatchPlan,
): { nextData: unknown; diffs: FieldDiffRecord[]; plannedKeys: Set<string>; targetIds: Set<string> } {
  const diffs: FieldDiffRecord[] = [];
  const plannedKeys = new Set<string>();
  const targetIds = new Set<string>();

  if (plan.entityType === 'concept-tr') {
    if (!isPlainObj(data)) {
      throw new CanonicalBatchError('UNSUPPORTED_TARGET_SHAPE', 'concept-tr must be a plain object.');
    }
    const nextMap = data as Record<string, unknown>;
    for (const op of plan.operations) {
      targetIds.add(op.id);
      for (const upd of op.updates) {
        const key = upd.path === 'value' ? op.id : `${op.id}.${upd.path}`;
        plannedKeys.add(`${op.id}:${upd.path}`);
        const cur = Object.prototype.hasOwnProperty.call(nextMap, key) ? nextMap[key] : MISSING_FIELD;
        if (!deepEqual(cur, upd.expectedOldValue)) {
          throw new CanonicalBatchError(
            'EXPECTED_VALUE_MISMATCH',
            `Expected value mismatch on concept-tr "${key}".`,
            { id: op.id, path: upd.path, expected: upd.expectedOldValue, actual: cur },
          );
        }
        if (upd.newValue === DELETE_FIELD) {
          delete nextMap[key];
        } else {
          nextMap[key] = upd.newValue;
        }
        diffs.push({ id: op.id, path: upd.path, beforeValue: cur, afterValue: upd.newValue === DELETE_FIELD ? MISSING_FIELD : upd.newValue });
      }
    }
    return { nextData: nextMap, diffs, plannedKeys, targetIds };
  }

  if (!Array.isArray(data)) {
    throw new CanonicalBatchError(
      'UNSUPPORTED_TARGET_SHAPE',
      `${plan.entityType} canonical file must be an array.`,
    );
  }

  const byId = new Map<string, Record<string, unknown>>();
  for (const item of data) {
    if (isPlainObj(item) && typeof item.id === 'string') {
      byId.set(item.id, item);
    }
  }

  for (const op of plan.operations) {
    const rec = byId.get(op.id);
    if (!rec) {
      throw new CanonicalBatchError('RECORD_NOT_FOUND', `Record not found: ${op.id}`, { id: op.id });
    }
    targetIds.add(op.id);

    for (const upd of op.updates) {
      const actualOld = getNestedField(rec, upd.path);
      if (!deepEqual(actualOld, upd.expectedOldValue)) {
        throw new CanonicalBatchError(
          'EXPECTED_VALUE_MISMATCH',
          `Expected value mismatch on ${op.id}.${upd.path}.`,
          { id: op.id, path: upd.path, expected: upd.expectedOldValue, actual: actualOld },
        );
      }
      setNestedField(rec, upd.path, upd.newValue);
      const actualNew = getNestedField(rec, upd.path);
      plannedKeys.add(`${op.id}:${upd.path}`);
      diffs.push({ id: op.id, path: upd.path, beforeValue: actualOld, afterValue: actualNew });
    }
  }

  return { nextData: data, diffs, plannedKeys, targetIds };
}

function verifyArrayBatchDiffs(
  beforeData: unknown,
  afterData: unknown,
  targetIds: Set<string>,
  plannedKeys: Set<string>,
): { ok: boolean; reason?: string; changedCount?: number } {
  if (!Array.isArray(beforeData) || !Array.isArray(afterData)) {
    return { ok: true, changedCount: targetIds.size };
  }
  if (beforeData.length !== afterData.length) {
    return { ok: false, reason: `Record count changed unexpectedly (${beforeData.length} -> ${afterData.length}).` };
  }

  const beforeMap = new Map<string, Record<string, unknown>>();
  for (const r of beforeData) {
    if (isPlainObj(r) && typeof r.id === 'string') beforeMap.set(r.id, r);
  }

  let changedRecords = 0;
  for (const r of afterData) {
    if (!isPlainObj(r) || typeof r.id !== 'string') continue;
    const rid = r.id;
    const prev = beforeMap.get(rid);
    if (!prev) {
      return { ok: false, reason: `Unexpected new record ID: ${rid}` };
    }
    if (!deepEqual(prev, r)) {
      changedRecords += 1;
      if (!targetIds.has(rid)) {
        return { ok: false, reason: `Unexpected record modified outside batch scope: ${rid}` };
      }
      const fieldDiffs = collectAllFieldDiffs(prev, r);
      for (const fd of fieldDiffs) {
        const key = `${rid}:${fd.path}`;
        if (!plannedKeys.has(key)) {
          // Also allow exact prefix match when replacing an entire object/array field
          const allowedByPrefix = Array.from(plannedKeys).some(
            (pk) => pk.startsWith(`${rid}:`) && fd.path.startsWith(`${pk.slice(rid.length + 1)}.`),
          );
          if (!allowedByPrefix) {
            return {
              ok: false,
              reason: `Unexpected field modified on ${rid}: ${fd.path}`,
            };
          }
        }
      }
    }
  }
  return { ok: true, changedCount: changedRecords };
}

export function applyCanonicalBatch(
  plan: CanonicalBatchPlan,
  options?: BatchApplyOptions,
): BatchApplyResult {
  validateBatchPlan(plan);
  const absTarget = path.resolve(plan.targetPath);
  const repoRoot = plan.repoRoot ?? process.cwd();
  const relTarget = path.relative(repoRoot, absTarget).replace(/\\/g, '/');
  const suggestedCommitMessage =
    plan.commitMessage ??
    `fix(data): apply ${plan.entityType} batch ${plan.batchId} (${plan.operations.length} records)`;

  if (plan.dryRun) {
    const shaBefore = computeFileSha256(absTarget);
    if (
      plan.expectedBaseSha256 &&
      shaBefore !== plan.expectedBaseSha256.trim().toUpperCase()
    ) {
      throw new CanonicalSafetyError(
        'SHA_MISMATCH',
        `Stale base SHA-256 in dry-run: expected ${plan.expectedBaseSha256.toUpperCase()}, found ${shaBefore}.`,
      );
    }
    const raw = fs.readFileSync(absTarget, 'utf8').replace(/^\uFEFF/, '');
    const parsed = JSON.parse(raw);
    const { nextData, diffs } = applyPlanInMemory(parsed, plan);
    const schemaRes = validateCanonicalJsonSchema(nextData, plan.entityType);
    if (!schemaRes.valid) {
      throw new CanonicalSafetyError(
        'SCHEMA_VALIDATION_FAILED',
        `Dry-run schema validation failed: ${schemaRes.errors.join('; ')}`,
        { errors: schemaRes.errors },
      );
    }
    if (plan.validateFn) {
      const res = plan.validateFn(nextData);
      const errs = Array.isArray(res) ? res : res && !res.valid ? res.errors : [];
      if (errs.length > 0) {
        throw new CanonicalSafetyError(
          'SCHEMA_VALIDATION_FAILED',
          `Dry-run custom validation failed: ${errs.join('; ')}`,
          { errors: errs },
        );
      }
    }
    return {
      ok: true,
      batchId: plan.batchId,
      entityType: plan.entityType,
      dryRun: true,
      targetPath: absTarget,
      shaBefore,
      shaAfter: shaBefore,
      appliedRecords: plan.operations.length,
      appliedFieldsCount: diffs.length,
      diffs,
      validationPassed: true,
      commitReady: false,
      scopedPaths: [relTarget],
      suggestedCommitMessage,
    };
  }

  let capturedDiffs: FieldDiffRecord[] = [];
  let capturedPlannedKeys = new Set<string>();
  let capturedTargetIds = new Set<string>();

  const writeRes = safeWriteCanonicalJson({
    targetPath: absTarget,
    owner: plan.owner,
    taskId: plan.batchId,
    entityType: plan.entityType,
    expectedBaseSha256: plan.expectedBaseSha256,
    repoRoot,
    lockDir: plan.lockDir,
    logPath: plan.logPath,
    lockTtlMs: plan.lockTtlMs,
    requireGitHead: plan.requireGitHead,
    validate: plan.validateFn,
    transform: (data) => {
      const res = applyPlanInMemory(data, plan);
      capturedDiffs = res.diffs;
      capturedPlannedKeys = res.plannedKeys;
      capturedTargetIds = res.targetIds;
      return res.nextData;
    },
    verifyDiff: (beforeData, afterData) =>
      verifyArrayBatchDiffs(beforeData, afterData, capturedTargetIds, capturedPlannedKeys),
  });

  let validationPassed = true;
  let validationOutput: string | undefined;
  if (options?.runValidationCommand) {
    try {
      validationOutput = execFileSync(
        options.runValidationCommand.command,
        options.runValidationCommand.args ?? [],
        {
          cwd: options.runValidationCommand.cwd ?? repoRoot,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        },
      );
    } catch (err: unknown) {
      validationPassed = false;
      const e = err as { stdout?: string; stderr?: string; message?: string };
      validationOutput = String(e.stdout ?? '') + String(e.stderr ?? e.message ?? '');
    }
  }

  return {
    ok: true,
    batchId: plan.batchId,
    entityType: plan.entityType,
    dryRun: false,
    targetPath: absTarget,
    shaBefore: writeRes.shaBefore,
    shaAfter: writeRes.shaAfter,
    appliedRecords: plan.operations.length,
    appliedFieldsCount: capturedDiffs.length,
    diffs: capturedDiffs,
    validationPassed,
    validationOutput,
    commitReady: validationPassed,
    scopedPaths: [relTarget],
    suggestedCommitMessage,
  };
}
