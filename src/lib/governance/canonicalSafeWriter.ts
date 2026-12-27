/**
 * @file src/lib/governance/canonicalSafeWriter.ts
 * @description AG-DICT-CANONICAL-SAFETY-118
 * Inter-process single-writer lock, triple SHA-256 optimistic concurrency guard,
 * schema/JSON validator, atomic temp-file replacement, and JSONL transaction logger
 * for canonical linguistic JSON files.
 *
 * Strictly uses Node.js built-ins + existing format-preserving serializer.
 */

import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { serializeLexemesPreservingFormat } from '../curation/lexemesFileFormat';

export const PROTECTED_CANONICAL_FILES = [
  'public/data/linguistic/lexemes.json',
  'public/data/linguistic/concepts.json',
  'public/data/linguistic/concept-tr.json',
  'public/data/linguistic/roots.json',
  'public/data/linguistic/word_families.json',
  'public/data/linguistic/families.json',
  'public/data/linguistic/morphemes.json',
  'public/data/linguistic/morphemes_v2.json',
  'public/data/linguistic/morpheme_sources.json',
  'public/data/dictionaries.json',
  'src/data/dictionaries.json',
] as const;

export type CanonicalEntityType =
  | 'lexeme'
  | 'concept'
  | 'concept-tr'
  | 'root'
  | 'word-family'
  | 'family'
  | 'morpheme'
  | 'morpheme-sources'
  | 'generic';

export type CanonicalSafetyErrorCode =
  | 'LOCK_CONFLICT'
  | 'SHA_MISMATCH'
  | 'INVALID_JSON'
  | 'SCHEMA_VALIDATION_FAILED'
  | 'UNEXPECTED_DIFF'
  | 'GIT_HEAD_UNAVAILABLE'
  | 'TARGET_NOT_FOUND'
  | 'WRITE_FAILED'
  | 'STALE_LOCK_RECLAIM_FAILED';

export class CanonicalSafetyError extends Error {
  readonly code: CanonicalSafetyErrorCode;
  readonly details?: Record<string, unknown>;

  constructor(
    code: CanonicalSafetyErrorCode,
    message: string,
    details?: Record<string, unknown>,
  ) {
    super(`[${code}] ${message}`);
    this.name = 'CanonicalSafetyError';
    this.code = code;
    this.details = details;
  }
}

export interface CanonicalLockRecord {
  lockId: string;
  owner: string;
  pid: number;
  hostname: string;
  targetPath: string;
  acquiredAt: string;
  expiresAt: string;
  ttlMs: number;
  headCommit: string | null;
  taskId?: string;
}

export interface CanonicalLockHandle {
  lockPath: string;
  record: CanonicalLockRecord;
}

export interface LockInspectionResult {
  exists: boolean;
  stale: boolean;
  staleReason?: string;
  record?: CanonicalLockRecord;
  lockPath: string;
}

export interface SafetyLogEntry {
  timestamp: string;
  event:
    | 'LOCK_ACQUIRED'
    | 'LOCK_RELEASED'
    | 'LOCK_CONFLICT'
    | 'STALE_LOCK_RECOVERED'
    | 'WRITE_SUCCESS'
    | 'WRITE_REJECTED';
  targetPath: string;
  owner: string;
  pid: number;
  taskId?: string;
  headCommit?: string | null;
  shaBefore?: string;
  shaAfter?: string;
  lockId?: string;
  changedCount?: number;
  errorCode?: string;
  message?: string;
  details?: Record<string, unknown>;
}

export interface SafeWriteTransformContext {
  shaBefore: string;
  headCommit: string | null;
  lock: CanonicalLockRecord;
}

export interface SafeWriteOptions<T = unknown> {
  targetPath: string;
  owner: string;
  taskId?: string;
  entityType?: CanonicalEntityType;
  expectedBaseSha256?: string;
  repoRoot?: string;
  lockDir?: string;
  logPath?: string;
  lockTtlMs?: number;
  corruptGraceMs?: number;
  requireGitHead?: boolean;
  transform: (data: T, ctx: SafeWriteTransformContext) => T;
  validate?: (data: T) => { valid: boolean; errors: string[] } | string[] | void;
  serialize?: (data: T, rawText: string) => string;
  verifyDiff?: (beforeData: T, afterData: T) => { ok: boolean; reason?: string; changedCount?: number };
  expectedChangedIds?: string[];
  allowedFields?: string[];
  maxChangedRecords?: number;
  verifyPostWrite?: (data: T) => { valid: boolean; errors: string[] } | string[] | void;
}

export interface SafeWriteResult<T = unknown> {
  ok: true;
  targetPath: string;
  headCommit: string | null;
  shaBefore: string;
  shaAfter: string;
  bytesWritten: number;
  changedCount: number;
  lock: CanonicalLockRecord;
  logPath: string;
  data?: T;
}

const DEFAULT_LOCK_TTL_MS = 5 * 60 * 1000;
const DEFAULT_CORRUPT_GRACE_MS = 5000;

const ALLOWED_DIALECTS = new Set(['KBD', 'ADY', 'COMMON']);
const FORBIDDEN_FREQ_KEYS = [
  'corpusFrequency',
  'frequency',
  'freq',
  'corpusFrequencyKbd',
  'corpusFrequencyAdy',
];

export function computeBufferSha256(input: Buffer | string): string {
  return crypto.createHash('sha256').update(input).digest('hex').toUpperCase();
}

export function computeFileSha256(filePath: string): string {
  const buf = fs.readFileSync(filePath);
  return computeBufferSha256(buf);
}

export function resolveGitHead(repoRoot: string): string | null {
  try {
    const out = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
    return /^[0-9a-f]{40}$/i.test(out) ? out : null;
  } catch {
    return null;
  }
}

export function isProcessAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'EPERM') return true;
    return false;
  }
}

function normalizePathForHash(filePath: string): string {
  const resolved = path.resolve(filePath);
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

export function getDefaultLockDir(repoRoot: string = process.cwd()): string {
  return path.join(repoRoot, 'storage', 'locks');
}

export function getDefaultLogPath(repoRoot: string = process.cwd()): string {
  return path.join(repoRoot, 'storage', 'logs', 'canonical_safety_log.jsonl');
}

export function getLockFilePath(
  targetPath: string,
  lockDir: string = getDefaultLockDir(),
): string {
  const hash = computeBufferSha256(normalizePathForHash(targetPath)).slice(0, 16).toLowerCase();
  return path.join(lockDir, `${hash}.lock.json`);
}

export function appendSafetyLog(logPath: string, entry: SafetyLogEntry): void {
  try {
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    fs.appendFileSync(logPath, `${JSON.stringify(entry)}\n`, 'utf8');
  } catch {
    // Logging must never corrupt or abort lock release after an atomic commit
  }
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

export function inspectCanonicalLock(
  targetPath: string,
  lockDir: string = getDefaultLockDir(),
  options?: { nowMs?: number; corruptGraceMs?: number },
): LockInspectionResult {
  const lockPath = getLockFilePath(targetPath, lockDir);
  if (!fs.existsSync(lockPath)) {
    return { exists: false, stale: false, lockPath };
  }

  const nowMs = options?.nowMs ?? Date.now();
  const corruptGraceMs = options?.corruptGraceMs ?? DEFAULT_CORRUPT_GRACE_MS;

  let stat: fs.Stats;
  let raw: string;
  try {
    stat = fs.statSync(lockPath);
    raw = fs.readFileSync(lockPath, 'utf8');
  } catch {
    return { exists: false, stale: false, lockPath };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const ageMs = nowMs - stat.mtimeMs;
    if (ageMs >= corruptGraceMs) {
      return { exists: true, stale: true, staleReason: 'CORRUPT_LOCK_FILE', lockPath };
    }
    return { exists: true, stale: false, staleReason: 'LOCK_INITIALIZING', lockPath };
  }

  if (
    !isPlainObject(parsed) ||
    typeof parsed.lockId !== 'string' ||
    typeof parsed.owner !== 'string' ||
    typeof parsed.pid !== 'number' ||
    typeof parsed.hostname !== 'string' ||
    typeof parsed.expiresAt !== 'string'
  ) {
    const ageMs = nowMs - stat.mtimeMs;
    if (ageMs >= corruptGraceMs) {
      return { exists: true, stale: true, staleReason: 'INVALID_LOCK_SCHEMA', lockPath };
    }
    return { exists: true, stale: false, staleReason: 'LOCK_INITIALIZING', lockPath };
  }

  const record = parsed as unknown as CanonicalLockRecord;
  const expiresMs = Date.parse(record.expiresAt);
  if (Number.isFinite(expiresMs) && nowMs > expiresMs) {
    return { exists: true, stale: true, staleReason: 'TTL_EXPIRED', record, lockPath };
  }

  if (record.hostname === os.hostname() && !isProcessAlive(record.pid)) {
    return { exists: true, stale: true, staleReason: 'OWNER_PROCESS_DEAD', record, lockPath };
  }

  return { exists: true, stale: false, record, lockPath };
}

function tryReclaimStaleLock(lockPath: string): boolean {
  const reclaimPath = `${lockPath}.reclaim.${process.pid}.${crypto.randomUUID()}`;
  try {
    fs.renameSync(lockPath, reclaimPath);
    try {
      fs.unlinkSync(reclaimPath);
    } catch {
      // Ignore cleanup failure after atomic rename
    }
    return true;
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return true;
    return false;
  }
}

export function acquireCanonicalLock(options: {
  targetPath: string;
  owner: string;
  lockDir?: string;
  ttlMs?: number;
  corruptGraceMs?: number;
  headCommit?: string | null;
  taskId?: string;
  logPath?: string;
}): CanonicalLockHandle {
  const owner = options.owner.trim();
  if (!owner) {
    throw new CanonicalSafetyError('LOCK_CONFLICT', 'Lock owner must be non-empty.');
  }
  const absTarget = path.resolve(options.targetPath);
  const lockDir = options.lockDir ?? getDefaultLockDir();
  const logPath = options.logPath ?? getDefaultLogPath();
  const ttlMs = options.ttlMs ?? DEFAULT_LOCK_TTL_MS;
  const corruptGraceMs = options.corruptGraceMs ?? DEFAULT_CORRUPT_GRACE_MS;
  const lockPath = getLockFilePath(absTarget, lockDir);

  fs.mkdirSync(lockDir, { recursive: true });

  const createExclusive = (): CanonicalLockHandle => {
    const now = Date.now();
    const record: CanonicalLockRecord = {
      lockId: crypto.randomUUID(),
      owner,
      pid: process.pid,
      hostname: os.hostname(),
      targetPath: absTarget,
      acquiredAt: new Date(now).toISOString(),
      expiresAt: new Date(now + ttlMs).toISOString(),
      ttlMs,
      headCommit: options.headCommit ?? null,
      ...(options.taskId ? { taskId: options.taskId } : {}),
    };
    const fd = fs.openSync(lockPath, 'wx');
    try {
      const payload = Buffer.from(JSON.stringify(record, null, 2), 'utf8');
      fs.writeSync(fd, payload, 0, payload.length);
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    appendSafetyLog(logPath, {
      timestamp: record.acquiredAt,
      event: 'LOCK_ACQUIRED',
      targetPath: absTarget,
      owner,
      pid: process.pid,
      taskId: options.taskId,
      headCommit: record.headCommit,
      lockId: record.lockId,
    });
    return { lockPath, record };
  };

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return createExclusive();
    } catch (err: unknown) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code !== 'EEXIST') {
        throw new CanonicalSafetyError(
          'WRITE_FAILED',
          `Failed to create lock file: ${(err as Error).message}`,
          { lockPath },
        );
      }

      const inspection = inspectCanonicalLock(absTarget, lockDir, { corruptGraceMs });
      if (!inspection.exists) {
        continue;
      }

      if (inspection.stale && attempt === 0) {
        const reclaimed = tryReclaimStaleLock(lockPath);
        if (!reclaimed) {
          throw new CanonicalSafetyError(
            'STALE_LOCK_RECLAIM_FAILED',
            `Could not reclaim stale lock: ${lockPath}`,
            { staleReason: inspection.staleReason, existingLock: inspection.record },
          );
        }
        appendSafetyLog(logPath, {
          timestamp: new Date().toISOString(),
          event: 'STALE_LOCK_RECOVERED',
          targetPath: absTarget,
          owner,
          pid: process.pid,
          taskId: options.taskId,
          message: `Recovered stale lock (${inspection.staleReason ?? 'UNKNOWN'})`,
          details: {
            staleReason: inspection.staleReason,
            previousOwner: inspection.record?.owner,
            previousPid: inspection.record?.pid,
            previousLockId: inspection.record?.lockId,
          },
        });
        continue;
      }

      appendSafetyLog(logPath, {
        timestamp: new Date().toISOString(),
        event: 'LOCK_CONFLICT',
        targetPath: absTarget,
        owner,
        pid: process.pid,
        taskId: options.taskId,
        errorCode: 'LOCK_CONFLICT',
        message: `Target locked by ${inspection.record?.owner ?? 'unknown'} (pid=${inspection.record?.pid ?? '?'})`,
        details: { existingLock: inspection.record ?? null, lockPath },
      });

      throw new CanonicalSafetyError(
        'LOCK_CONFLICT',
        `Canonical file is locked by ${inspection.record?.owner ?? 'unknown'} (pid=${inspection.record?.pid ?? '?'})`,
        { lockPath, existingLock: inspection.record ?? null },
      );
    }
  }

  throw new CanonicalSafetyError('LOCK_CONFLICT', `Lock acquisition exhausted for ${absTarget}`, {
    lockPath,
  });
}

export function releaseCanonicalLock(
  handle: CanonicalLockHandle,
  logPath?: string,
): boolean {
  try {
    if (!fs.existsSync(handle.lockPath)) return false;
    const raw = fs.readFileSync(handle.lockPath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CanonicalLockRecord>;
    if (parsed.lockId !== handle.record.lockId) {
      return false;
    }
    fs.unlinkSync(handle.lockPath);
    if (logPath) {
      appendSafetyLog(logPath, {
        timestamp: new Date().toISOString(),
        event: 'LOCK_RELEASED',
        targetPath: handle.record.targetPath,
        owner: handle.record.owner,
        pid: handle.record.pid,
        taskId: handle.record.taskId,
        lockId: handle.record.lockId,
      });
    }
    return true;
  } catch {
    return false;
  }
}

export function validateCanonicalJsonSchema(
  data: unknown,
  entityType: CanonicalEntityType = 'generic',
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (data === null || data === undefined || typeof data !== 'object') {
    return { valid: false, errors: ['Canonical JSON root must be an object or array.'] };
  }

  if (entityType === 'concept-tr') {
    if (!isPlainObject(data)) {
      errors.push('concept-tr must be a plain object mapping conceptId -> label.');
    }
    return { valid: errors.length === 0, errors };
  }

  if (entityType === 'morpheme-sources') {
    if (!isPlainObject(data) || !('sources' in data) || !Array.isArray(data.sources)) {
      errors.push('morpheme-sources must be an object with a sources array.');
    }
    return { valid: errors.length === 0, errors };
  }

  if (entityType === 'generic') {
    return { valid: true, errors };
  }

  // Array-backed canonical entities: lexeme, concept, root, word-family, family, morpheme
  if (!Array.isArray(data)) {
    return { valid: false, errors: [`${entityType} JSON root must be an array.`] };
  }
  if (data.length === 0) {
    errors.push(`${entityType} array must not be empty.`);
    return { valid: false, errors };
  }

  const seenIds = new Set<string>();
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    if (!isPlainObject(item)) {
      errors.push(`Record at index ${i} must be an object.`);
      if (errors.length >= 20) break;
      continue;
    }
    const id = typeof item.id === 'string' ? item.id.trim() : '';
    if (!id) {
      errors.push(`Record at index ${i} is missing non-empty string id.`);
    } else if (seenIds.has(id)) {
      errors.push(`Duplicate id detected: ${id}`);
    } else {
      seenIds.add(id);
    }

    if (entityType === 'lexeme') {
      if (typeof item.form !== 'string' || !item.form.trim()) {
        errors.push(`Lexeme ${id || i} is missing non-empty form.`);
      }
      if (item.dialect !== undefined && !ALLOWED_DIALECTS.has(String(item.dialect))) {
        errors.push(`Lexeme ${id || i} has invalid dialect: ${String(item.dialect)}`);
      }
      if (item.pos !== undefined && item.partOfSpeech !== undefined && item.pos !== item.partOfSpeech) {
        errors.push(`Lexeme ${id || i} has pos (${String(item.pos)}) != partOfSpeech (${String(item.partOfSpeech)}).`);
      }
      for (const fk of FORBIDDEN_FREQ_KEYS) {
        if (Object.prototype.hasOwnProperty.call(item, fk)) {
          errors.push(`Lexeme ${id || i} contains forbidden frequency field: ${fk}`);
        }
      }
    } else if (entityType === 'root') {
      // Loanword placeholder roots (R-LOAN-* / etymologyType: 'borrowed') legitimately carry empty form
      const isLoanPlaceholder =
        id.startsWith('R-LOAN-') || item.etymologyType === 'borrowed' || item.etymologyType === 'loanword';
      if (!isLoanPlaceholder && (typeof item.form !== 'string' || !item.form.trim())) {
        errors.push(`${entityType} ${id || i} is missing non-empty form.`);
      }
    } else if (entityType === 'morpheme') {
      if (typeof item.form !== 'string' || !item.form.trim()) {
        errors.push(`${entityType} ${id || i} is missing non-empty form.`);
      }
    } else if (entityType === 'concept') {
      if (typeof item.tr !== 'string' || !item.tr.trim()) {
        errors.push(`Concept ${id || i} is missing non-empty tr label.`);
      }
      if (item.status !== undefined && !['active', 'deprecated', 'merged', 'retired'].includes(String(item.status))) {
        errors.push(`Concept ${id || i} has invalid status: ${String(item.status)}`);
      }
    }

    if (errors.length >= 20) break;
  }

  return { valid: errors.length === 0, errors };
}

function normalizeValidationErrors(
  res: { valid: boolean; errors: string[] } | string[] | void,
): string[] {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  return res.valid ? [] : res.errors;
}

function computeArrayRecordDiffs(
  beforeArr: unknown[],
  afterArr: unknown[],
): { changedIds: string[]; changedFieldsById: Map<string, string[]> } {
  const beforeMap = new Map<string, Record<string, unknown>>();
  const afterMap = new Map<string, Record<string, unknown>>();
  for (const r of beforeArr) {
    if (isPlainObject(r) && typeof r.id === 'string') beforeMap.set(r.id, r);
  }
  for (const r of afterArr) {
    if (isPlainObject(r) && typeof r.id === 'string') afterMap.set(r.id, r);
  }
  const allIds = new Set([...beforeMap.keys(), ...afterMap.keys()]);
  const changedIds: string[] = [];
  const changedFieldsById = new Map<string, string[]>();

  for (const id of allIds) {
    const b = beforeMap.get(id);
    const a = afterMap.get(id);
    if (!b || !a) {
      changedIds.push(id);
      changedFieldsById.set(id, ['*']);
      continue;
    }
    const keys = new Set([...Object.keys(b), ...Object.keys(a)]);
    const fields: string[] = [];
    for (const k of keys) {
      if (JSON.stringify(b[k]) !== JSON.stringify(a[k])) {
        fields.push(k);
      }
    }
    if (fields.length > 0) {
      changedIds.push(id);
      changedFieldsById.set(id, fields.sort());
    }
  }

  return { changedIds: changedIds.sort(), changedFieldsById };
}

export function safeWriteCanonicalJson<T = unknown>(
  options: SafeWriteOptions<T>,
): SafeWriteResult<T> {
  const absTarget = path.resolve(options.targetPath);
  const repoRoot = options.repoRoot ?? process.cwd();
  const lockDir = options.lockDir ?? getDefaultLockDir(repoRoot);
  const logPath = options.logPath ?? getDefaultLogPath(repoRoot);
  const owner = options.owner.trim();

  // Step 1: Determine current Git HEAD
  const headCommit = resolveGitHead(repoRoot);
  if (options.requireGitHead && !headCommit) {
    const err = new CanonicalSafetyError(
      'GIT_HEAD_UNAVAILABLE',
      `Could not determine Git HEAD in ${repoRoot}.`,
    );
    appendSafetyLog(logPath, {
      timestamp: new Date().toISOString(),
      event: 'WRITE_REJECTED',
      targetPath: absTarget,
      owner,
      pid: process.pid,
      taskId: options.taskId,
      errorCode: err.code,
      message: err.message,
    });
    throw err;
  }

  // Step 2: Check target existence & record initial SHA-256
  if (!fs.existsSync(absTarget)) {
    throw new CanonicalSafetyError('TARGET_NOT_FOUND', `Canonical target not found: ${absTarget}`);
  }
  const shaBefore = computeFileSha256(absTarget);
  if (
    options.expectedBaseSha256 &&
    shaBefore !== options.expectedBaseSha256.trim().toUpperCase()
  ) {
    const err = new CanonicalSafetyError(
      'SHA_MISMATCH',
      `Stale base SHA-256 for ${path.basename(absTarget)}: expected ${options.expectedBaseSha256.toUpperCase()}, found ${shaBefore}.`,
      { expectedBaseSha256: options.expectedBaseSha256.toUpperCase(), actualSha256: shaBefore },
    );
    appendSafetyLog(logPath, {
      timestamp: new Date().toISOString(),
      event: 'WRITE_REJECTED',
      targetPath: absTarget,
      owner,
      pid: process.pid,
      taskId: options.taskId,
      headCommit,
      shaBefore,
      errorCode: err.code,
      message: err.message,
    });
    throw err;
  }

  // Step 3: Acquire inter-process exclusive lock
  const lockHandle = acquireCanonicalLock({
    targetPath: absTarget,
    owner,
    lockDir,
    ttlMs: options.lockTtlMs,
    corruptGraceMs: options.corruptGraceMs,
    headCommit,
    taskId: options.taskId,
    logPath,
  });

  let tmpPath: string | null = null;
  try {
    // Step 4: Re-read under lock and re-verify SHA-256
    const rawBuf = fs.readFileSync(absTarget);
    const shaUnderLock = computeBufferSha256(rawBuf);
    if (shaUnderLock !== shaBefore) {
      throw new CanonicalSafetyError(
        'SHA_MISMATCH',
        `File changed while acquiring lock: expected ${shaBefore}, found ${shaUnderLock}.`,
        { expectedBaseSha256: shaBefore, actualSha256: shaUnderLock },
      );
    }

    const rawText = rawBuf.toString('utf8');
    const cleanText = rawText.replace(/^\uFEFF/, '');
    let parsed: T;
    try {
      parsed = JSON.parse(cleanText) as T;
    } catch (e: unknown) {
      throw new CanonicalSafetyError(
        'INVALID_JSON',
        `Existing canonical file is not valid JSON: ${(e as Error).message}`,
      );
    }

    const needsBeforeClone = Boolean(
      options.verifyDiff ||
        options.expectedChangedIds ||
        options.allowedFields ||
        options.maxChangedRecords !== undefined,
    );
    const beforeSnapshot = needsBeforeClone ? (JSON.parse(cleanText) as T) : undefined;

    // Transform
    const nextData = options.transform(parsed, {
      shaBefore,
      headCommit,
      lock: lockHandle.record,
    });

    // Step 7: Validate schema + custom invariants
    const schemaRes = validateCanonicalJsonSchema(nextData, options.entityType ?? 'generic');
    if (!schemaRes.valid) {
      throw new CanonicalSafetyError(
        'SCHEMA_VALIDATION_FAILED',
        `Schema validation failed: ${schemaRes.errors.join('; ')}`,
        { errors: schemaRes.errors },
      );
    }
    const customErrors = normalizeValidationErrors(options.validate?.(nextData));
    if (customErrors.length > 0) {
      throw new CanonicalSafetyError(
        'SCHEMA_VALIDATION_FAILED',
        `Custom validation failed: ${customErrors.join('; ')}`,
        { errors: customErrors },
      );
    }

    // Diff verification prior to writing temp file
    let changedCount = 0;
    if (needsBeforeClone && beforeSnapshot !== undefined) {
      if (options.verifyDiff) {
        const diffCheck = options.verifyDiff(beforeSnapshot, nextData);
        if (!diffCheck.ok) {
          throw new CanonicalSafetyError(
            'UNEXPECTED_DIFF',
            diffCheck.reason ?? 'Unexpected canonical diff detected.',
          );
        }
        changedCount = diffCheck.changedCount ?? 0;
      }
      if (
        (options.expectedChangedIds ||
          options.allowedFields ||
          options.maxChangedRecords !== undefined) &&
        Array.isArray(beforeSnapshot) &&
        Array.isArray(nextData)
      ) {
        const { changedIds, changedFieldsById } = computeArrayRecordDiffs(beforeSnapshot, nextData);
        changedCount = changedIds.length;

        if (
          options.maxChangedRecords !== undefined &&
          changedIds.length > options.maxChangedRecords
        ) {
          throw new CanonicalSafetyError(
            'UNEXPECTED_DIFF',
            `Changed record count ${changedIds.length} exceeds maxChangedRecords ${options.maxChangedRecords}.`,
            { changedIds },
          );
        }

        if (options.expectedChangedIds) {
          const allowed = new Set(options.expectedChangedIds);
          const unexpectedIds = changedIds.filter((id) => !allowed.has(id));
          if (unexpectedIds.length > 0) {
            throw new CanonicalSafetyError(
              'UNEXPECTED_DIFF',
              `Unexpected modified record IDs: ${unexpectedIds.join(', ')}`,
              { unexpectedIds },
            );
          }
        }

        if (options.allowedFields) {
          const allowedTopFields = new Set(options.allowedFields.map((f) => f.split('.')[0]));
          for (const [id, fields] of changedFieldsById.entries()) {
            const disallowed = fields.filter((f) => f !== '*' && !allowedTopFields.has(f));
            if (disallowed.length > 0) {
              throw new CanonicalSafetyError(
                'UNEXPECTED_DIFF',
                `Disallowed modified field(s) on ${id}: ${disallowed.join(', ')}`,
                { id, disallowed },
              );
            }
          }
        }
      }
    }

    // Step 6: Prepare serialized output & verify valid JSON
    const serialized = options.serialize
      ? options.serialize(nextData, rawText)
      : serializeLexemesPreservingFormat(nextData, rawText);

    try {
      JSON.parse(serialized.replace(/^\uFEFF/, ''));
    } catch (e: unknown) {
      throw new CanonicalSafetyError(
        'INVALID_JSON',
        `Serialized output is not valid JSON: ${(e as Error).message}`,
      );
    }

    const outBuf = Buffer.from(serialized, 'utf8');
    const expectedAfterSha = computeBufferSha256(outBuf);

    // Pre-write SHA-256 recheck (Step 4)
    const preWriteSha = computeFileSha256(absTarget);
    if (preWriteSha !== shaBefore) {
      throw new CanonicalSafetyError(
        'SHA_MISMATCH',
        `Target file changed before temp write: expected ${shaBefore}, found ${preWriteSha}.`,
        { expectedBaseSha256: shaBefore, actualSha256: preWriteSha },
      );
    }

    // Write sibling temp file + fsync
    tmpPath = `${absTarget}.tmp.${process.pid}.${crypto.randomUUID()}`;
    const fd = fs.openSync(tmpPath, 'w');
    try {
      fs.writeSync(fd, outBuf, 0, outBuf.length);
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }

    // Verify temp file integrity before atomic rename
    const tmpBuf = fs.readFileSync(tmpPath);
    const tmpSha = computeBufferSha256(tmpBuf);
    if (tmpSha !== expectedAfterSha) {
      throw new CanonicalSafetyError(
        'WRITE_FAILED',
        `Temp file SHA-256 mismatch: expected ${expectedAfterSha}, got ${tmpSha}.`,
      );
    }
    try {
      JSON.parse(tmpBuf.toString('utf8').replace(/^\uFEFF/, ''));
    } catch (e: unknown) {
      throw new CanonicalSafetyError(
        'INVALID_JSON',
        `Temp file failed JSON round-trip parse: ${(e as Error).message}`,
      );
    }

    // Step 5 & 8: Final SHA-256 recheck immediately before atomic rename
    const preRenameSha = computeFileSha256(absTarget);
    if (preRenameSha !== shaBefore) {
      throw new CanonicalSafetyError(
        'SHA_MISMATCH',
        `Target file changed before atomic rename: expected ${shaBefore}, found ${preRenameSha}.`,
        { expectedBaseSha256: shaBefore, actualSha256: preRenameSha },
      );
    }

    fs.renameSync(tmpPath, absTarget);
    tmpPath = null;

    // Step 9: Post-write verification
    const postBuf = fs.readFileSync(absTarget);
    const shaAfter = computeBufferSha256(postBuf);
    if (shaAfter !== expectedAfterSha) {
      throw new CanonicalSafetyError(
        'WRITE_FAILED',
        `Post-write SHA-256 verification failed: expected ${expectedAfterSha}, got ${shaAfter}.`,
      );
    }
    const postParsed = JSON.parse(postBuf.toString('utf8').replace(/^\uFEFF/, '')) as T;
    if (options.verifyPostWrite) {
      const postErrors = normalizeValidationErrors(options.verifyPostWrite(postParsed));
      if (postErrors.length > 0) {
        throw new CanonicalSafetyError(
          'SCHEMA_VALIDATION_FAILED',
          `Post-write verification failed: ${postErrors.join('; ')}`,
          { errors: postErrors },
        );
      }
    }

    // Step 10: Log transaction success
    appendSafetyLog(logPath, {
      timestamp: new Date().toISOString(),
      event: 'WRITE_SUCCESS',
      targetPath: absTarget,
      owner,
      pid: process.pid,
      taskId: options.taskId,
      headCommit,
      shaBefore,
      shaAfter,
      lockId: lockHandle.record.lockId,
      changedCount,
    });

    return {
      ok: true,
      targetPath: absTarget,
      headCommit,
      shaBefore,
      shaAfter,
      bytesWritten: outBuf.length,
      changedCount,
      lock: lockHandle.record,
      logPath,
      data: postParsed,
    };
  } catch (err: unknown) {
    if (tmpPath && fs.existsSync(tmpPath)) {
      try {
        fs.unlinkSync(tmpPath);
      } catch {
        // Best-effort temp cleanup
      }
    }
    const safetyErr =
      err instanceof CanonicalSafetyError
        ? err
        : new CanonicalSafetyError('WRITE_FAILED', (err as Error).message);

    appendSafetyLog(logPath, {
      timestamp: new Date().toISOString(),
      event: 'WRITE_REJECTED',
      targetPath: absTarget,
      owner,
      pid: process.pid,
      taskId: options.taskId,
      headCommit,
      shaBefore,
      lockId: lockHandle.record.lockId,
      errorCode: err instanceof Error && 'code' in err ? String((err as { code?: unknown }).code) : safetyErr.code,
      message: safetyErr.message,
    });
    if (err instanceof CanonicalSafetyError) throw err;
    throw err;
  } finally {
    releaseCanonicalLock(lockHandle, logPath);
  }
}
