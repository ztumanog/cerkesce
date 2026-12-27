#!/usr/bin/env npx tsx
/**
 * AG-DICT-CANONICAL-SAFETY-118
 * CLI entrypoint for canonical safety status, lock inspection, Git safety checks,
 * and controlled 25–50 record batch application.
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  applyCanonicalBatch,
  type CanonicalBatchPlan,
} from '../src/lib/governance/canonicalBatchApplier';
import {
  checkGitPreWriteState,
  checkPrePushSafety,
  checkTargetedPreCommitDiff,
  inspectScopedStaging,
} from '../src/lib/governance/canonicalGitGuard';
import {
  PROTECTED_CANONICAL_FILES,
  computeFileSha256,
  getDefaultLockDir,
  inspectCanonicalLock,
} from '../src/lib/governance/canonicalSafeWriter';

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return undefined;
}

function cmdStatus(repoRoot: string): void {
  const gitState = checkGitPreWriteState({
    repoRoot,
    certifiedTag: 'v1.0.0-data-certified',
    expectedCertifiedCommit: '26757bbe3caf11bd5774400e226c9e9852c3a6ce',
  });
  const pushState = checkPrePushSafety({
    repoRoot,
    skipFetch: true,
    certifiedTag: 'v1.0.0-data-certified',
    expectedCertifiedCommit: '26757bbe3caf11bd5774400e226c9e9852c3a6ce',
  });

  const files = PROTECTED_CANONICAL_FILES.map((rel) => {
    const abs = path.join(repoRoot, rel);
    const exists = fs.existsSync(abs);
    const size = exists ? fs.statSync(abs).size : 0;
    const sha256 = exists ? computeFileSha256(abs) : 'MISSING';
    const lock = inspectCanonicalLock(abs, getDefaultLockDir(repoRoot));
    return { path: rel, exists, size, sha256, locked: lock.exists && !lock.stale, staleLock: lock.stale };
  });

  console.log(
    JSON.stringify(
      {
        git: gitState,
        pushReadiness: pushState,
        protectedFileCount: files.length,
        protectedFiles: files,
      },
      null,
      2,
    ),
  );
}

function cmdLocks(repoRoot: string): void {
  const lockDir = getDefaultLockDir(repoRoot);
  if (!fs.existsSync(lockDir)) {
    console.log(JSON.stringify({ lockDir, locks: [] }, null, 2));
    return;
  }
  const entries = fs
    .readdirSync(lockDir)
    .filter((f) => f.endsWith('.lock.json'))
    .map((f) => {
      const lockPath = path.join(lockDir, f);
      const raw = fs.readFileSync(lockPath, 'utf8');
      return { file: f, lockPath, raw: JSON.parse(raw) };
    });
  console.log(JSON.stringify({ lockDir, locks: entries }, null, 2));
}

function cmdCheckGit(repoRoot: string): void {
  const scopeArg = getArg('--scope') ?? '';
  const scope = scopeArg
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const staging = inspectScopedStaging(repoRoot, scope);
  const diffCheck = checkTargetedPreCommitDiff(repoRoot, scope);
  console.log(JSON.stringify({ staging, diffCheck }, null, 2));
}

function cmdApplyBatch(repoRoot: string): void {
  const planPath = getArg('--plan');
  if (!planPath) {
    throw new Error('Missing required flag: --plan <path-to-batch-plan.json>');
  }
  const dryRun = process.argv.includes('--dry-run');
  const raw = fs.readFileSync(path.resolve(repoRoot, planPath), 'utf8');
  const plan = JSON.parse(raw) as CanonicalBatchPlan;
  const result = applyCanonicalBatch({ ...plan, repoRoot, dryRun: dryRun || plan.dryRun });
  console.log(JSON.stringify(result, null, 2));
}

function main(): void {
  const cmd = process.argv[2] ?? 'status';
  const repoRoot = getArg('--repo') ? path.resolve(getArg('--repo')!) : process.cwd();

  switch (cmd) {
    case 'status':
      cmdStatus(repoRoot);
      break;
    case 'locks':
      cmdLocks(repoRoot);
      break;
    case 'check-git':
      cmdCheckGit(repoRoot);
      break;
    case 'apply-batch':
      cmdApplyBatch(repoRoot);
      break;
    default:
      console.error(`Unknown command: ${cmd}. Use: status | locks | check-git | apply-batch`);
      process.exit(1);
  }
}

main();
