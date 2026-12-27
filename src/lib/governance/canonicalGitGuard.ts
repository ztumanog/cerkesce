/**
 * @file src/lib/governance/canonicalGitGuard.ts
 * @description AG-DICT-CANONICAL-SAFETY-118
 * Non-destructive Git safety guards for canonical data workflows.
 *
 * Guarantees:
 * - Never performs force push, rebase, or destructive reset.
 * - Preserves other agents' working-tree and untracked changes.
 * - Refuses to commit when foreign files are staged or whitespace errors exist.
 * - Refuses to push when remote branch has advanced (non-fast-forward).
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export type GitGuardErrorCode =
  | 'NOT_A_GIT_REPO'
  | 'DETACHED_HEAD'
  | 'REMOTE_AHEAD'
  | 'REMOTE_ADVANCED'
  | 'NON_FAST_FORWARD'
  | 'FOREIGN_FILE_STAGED'
  | 'NO_SCOPED_FILES_STAGED'
  | 'WHITESPACE_DIFF_ERROR'
  | 'REBASE_OR_MERGE_IN_PROGRESS'
  | 'CERTIFIED_TAG_MISMATCH'
  | 'GIT_COMMAND_FAILED';

export class GitSafetyError extends Error {
  readonly code: GitGuardErrorCode;
  readonly details?: Record<string, unknown>;

  constructor(
    code: GitGuardErrorCode,
    message: string,
    details?: Record<string, unknown>,
  ) {
    super(`[${code}] ${message}`);
    this.name = 'GitSafetyError';
    this.code = code;
    this.details = details;
  }
}

export interface GitPreWriteState {
  repoRoot: string;
  branch: string;
  localHead: string;
  remote: string;
  remoteRef: string;
  remoteHead: string | null;
  ahead: number;
  behind: number;
  inProgressOperation: string | null;
  certifiedTag?: string;
  certifiedTagCommit?: string | null;
  safeToWrite: boolean;
  blockReasons: string[];
}

export interface ScopedStagingInspection {
  allowedPaths: string[];
  scopedWorkingFiles: string[];
  foreignWorkingFiles: string[];
  scopedStagedFiles: string[];
  foreignStagedFiles: string[];
  cleanForScopedCommit: boolean;
}

export interface TargetedDiffReport {
  ok: boolean;
  code?: GitGuardErrorCode;
  message: string;
  staging: ScopedStagingInspection;
  diffStat: string;
  whitespaceErrors: string;
}

export interface PrePushSafetyReport {
  allowed: boolean;
  code?: GitGuardErrorCode;
  message: string;
  remote: string;
  branch: string;
  localHead: string;
  remoteHead: string | null;
  ahead: number;
  behind: number;
  fastForwardOnly: boolean;
  certifiedTag?: string;
  certifiedTagCommit?: string | null;
}

export interface SafePushResult {
  pushed: boolean;
  dryRun: boolean;
  report: PrePushSafetyReport;
  output?: string;
}

function runGit(
  repoRoot: string,
  args: string[],
  options?: { allowFail?: boolean },
): { status: number; stdout: string; stderr: string } {
  try {
    const stdout = execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { status: 0, stdout: stdout.replace(/\r\n/g, '\n'), stderr: '' };
  } catch (err: unknown) {
    const e = err as { status?: number; stdout?: string | Buffer; stderr?: string | Buffer; message?: string };
    const stdout = String(e.stdout ?? '').replace(/\r\n/g, '\n');
    const stderr = String(e.stderr ?? e.message ?? '').replace(/\r\n/g, '\n');
    if (options?.allowFail) {
      return { status: typeof e.status === 'number' ? e.status : 1, stdout, stderr };
    }
    throw new GitSafetyError(
      'GIT_COMMAND_FAILED',
      `git ${args.join(' ')} failed: ${stderr.trim() || stdout.trim()}`,
    );
  }
}

export function normalizeRepoRelPath(filePath: string): string {
  return filePath.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/+$/, '');
}

function detectInProgressGitOp(repoRoot: string): string | null {
  const gitDirRes = runGit(repoRoot, ['rev-parse', '--git-dir'], { allowFail: true });
  if (gitDirRes.status !== 0) return null;
  const gitDir = path.resolve(repoRoot, gitDirRes.stdout.trim());
  if (fs.existsSync(path.join(gitDir, 'rebase-merge'))) return 'rebase-merge';
  if (fs.existsSync(path.join(gitDir, 'rebase-apply'))) return 'rebase-apply';
  if (fs.existsSync(path.join(gitDir, 'MERGE_HEAD'))) return 'merge';
  if (fs.existsSync(path.join(gitDir, 'CHERRY_PICK_HEAD'))) return 'cherry-pick';
  return null;
}

function getTagCommit(repoRoot: string, tagName: string): string | null {
  const res = runGit(repoRoot, ['rev-parse', '--verify', `${tagName}^{commit}`], { allowFail: true });
  return res.status === 0 ? res.stdout.trim() : null;
}

export function checkGitPreWriteState(options: {
  repoRoot: string;
  remote?: string;
  branch?: string;
  fetch?: boolean;
  certifiedTag?: string;
  expectedCertifiedCommit?: string;
}): GitPreWriteState {
  const repoRoot = path.resolve(options.repoRoot);
  const remote = options.remote ?? 'origin';

  const inside = runGit(repoRoot, ['rev-parse', '--is-inside-work-tree'], { allowFail: true });
  if (inside.status !== 0 || inside.stdout.trim() !== 'true') {
    throw new GitSafetyError('NOT_A_GIT_REPO', `${repoRoot} is not inside a Git repository.`);
  }

  if (options.fetch) {
    runGit(repoRoot, ['fetch', remote]);
  }

  const branchRes = runGit(repoRoot, ['rev-parse', '--abbrev-ref', 'HEAD']);
  const branch = options.branch ?? branchRes.stdout.trim();
  const localHead = runGit(repoRoot, ['rev-parse', 'HEAD']).stdout.trim();
  const remoteRef = `${remote}/${branch}`;
  const inProgressOperation = detectInProgressGitOp(repoRoot);

  const blockReasons: string[] = [];
  if (branch === 'HEAD') {
    blockReasons.push('DETACHED_HEAD');
  }
  if (inProgressOperation) {
    blockReasons.push(`REBASE_OR_MERGE_IN_PROGRESS:${inProgressOperation}`);
  }

  const remoteHeadRes = runGit(repoRoot, ['rev-parse', '--verify', remoteRef], { allowFail: true });
  const remoteHead = remoteHeadRes.status === 0 ? remoteHeadRes.stdout.trim() : null;

  let ahead = 0;
  let behind = 0;
  if (remoteHead) {
    const lr = runGit(repoRoot, ['rev-list', '--left-right', '--count', `${remoteRef}...HEAD`]);
    const [behindStr, aheadStr] = lr.stdout.trim().split(/\s+/);
    behind = Number(behindStr) || 0;
    ahead = Number(aheadStr) || 0;
    if (behind > 0) {
      blockReasons.push(`REMOTE_AHEAD:${behind}`);
    }
  }

  let certifiedTagCommit: string | null | undefined;
  if (options.certifiedTag) {
    certifiedTagCommit = getTagCommit(repoRoot, options.certifiedTag);
    if (
      options.expectedCertifiedCommit &&
      certifiedTagCommit !== options.expectedCertifiedCommit
    ) {
      blockReasons.push(
        `CERTIFIED_TAG_MISMATCH:expected=${options.expectedCertifiedCommit},actual=${certifiedTagCommit ?? 'MISSING'}`,
      );
    }
  }

  return {
    repoRoot,
    branch,
    localHead,
    remote,
    remoteRef,
    remoteHead,
    ahead,
    behind,
    inProgressOperation,
    certifiedTag: options.certifiedTag,
    certifiedTagCommit,
    safeToWrite: blockReasons.length === 0,
    blockReasons,
  };
}

function parsePorcelainPath(line: string): string {
  const raw = line.slice(3).trim();
  const arrowIdx = raw.indexOf(' -> ');
  const chosen = arrowIdx >= 0 ? raw.slice(arrowIdx + 4) : raw;
  const unquoted = chosen.startsWith('"') && chosen.endsWith('"') ? chosen.slice(1, -1) : chosen;
  return normalizeRepoRelPath(unquoted);
}

export function inspectScopedStaging(
  repoRoot: string,
  allowedPaths: string[],
): ScopedStagingInspection {
  const absRoot = path.resolve(repoRoot);
  const allowedNormalized = allowedPaths.map((p) => {
    const rel = path.isAbsolute(p) ? path.relative(absRoot, p) : p;
    return normalizeRepoRelPath(rel);
  });
  const allowedSet = new Set(allowedNormalized);

  const statusRes = runGit(absRoot, ['status', '--porcelain=v1', '-uall']);
  const workingFiles = statusRes.stdout
    .split('\n')
    .filter((line) => line.length >= 4)
    .map(parsePorcelainPath);

  const stagedRes = runGit(absRoot, ['diff', '--cached', '--name-only']);
  const stagedFiles = stagedRes.stdout
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map(normalizeRepoRelPath);

  const scopedWorkingFiles = workingFiles.filter((f) => allowedSet.has(f));
  const foreignWorkingFiles = workingFiles.filter((f) => !allowedSet.has(f));
  const scopedStagedFiles = stagedFiles.filter((f) => allowedSet.has(f));
  const foreignStagedFiles = stagedFiles.filter((f) => !allowedSet.has(f));

  return {
    allowedPaths: allowedNormalized,
    scopedWorkingFiles: Array.from(new Set(scopedWorkingFiles)).sort(),
    foreignWorkingFiles: Array.from(new Set(foreignWorkingFiles)).sort(),
    scopedStagedFiles: Array.from(new Set(scopedStagedFiles)).sort(),
    foreignStagedFiles: Array.from(new Set(foreignStagedFiles)).sort(),
    cleanForScopedCommit: foreignStagedFiles.length === 0,
  };
}

export function stageOnlyScopedFiles(
  repoRoot: string,
  allowedPaths: string[],
): ScopedStagingInspection {
  const absRoot = path.resolve(repoRoot);
  const pre = inspectScopedStaging(absRoot, allowedPaths);
  if (pre.foreignStagedFiles.length > 0) {
    throw new GitSafetyError(
      'FOREIGN_FILE_STAGED',
      `Refusing to stage: foreign file(s) already staged: ${pre.foreignStagedFiles.join(', ')}`,
      { foreignStagedFiles: pre.foreignStagedFiles },
    );
  }

  const existingTargets = pre.allowedPaths.filter((rel) =>
    fs.existsSync(path.join(absRoot, rel)),
  );
  if (existingTargets.length > 0) {
    runGit(absRoot, ['add', '--', ...existingTargets]);
  }

  const post = inspectScopedStaging(absRoot, allowedPaths);
  if (post.foreignStagedFiles.length > 0) {
    throw new GitSafetyError(
      'FOREIGN_FILE_STAGED',
      `Unexpected foreign file(s) in staging area: ${post.foreignStagedFiles.join(', ')}`,
      { foreignStagedFiles: post.foreignStagedFiles },
    );
  }
  return post;
}

export function checkTargetedPreCommitDiff(
  repoRoot: string,
  allowedPaths: string[],
): TargetedDiffReport {
  const absRoot = path.resolve(repoRoot);
  const op = detectInProgressGitOp(absRoot);
  const staging = inspectScopedStaging(absRoot, allowedPaths);

  if (op) {
    return {
      ok: false,
      code: 'REBASE_OR_MERGE_IN_PROGRESS',
      message: `Git operation in progress: ${op}`,
      staging,
      diffStat: '',
      whitespaceErrors: '',
    };
  }
  if (staging.foreignStagedFiles.length > 0) {
    return {
      ok: false,
      code: 'FOREIGN_FILE_STAGED',
      message: `Foreign file(s) staged: ${staging.foreignStagedFiles.join(', ')}`,
      staging,
      diffStat: '',
      whitespaceErrors: '',
    };
  }
  if (staging.scopedStagedFiles.length === 0) {
    return {
      ok: false,
      code: 'NO_SCOPED_FILES_STAGED',
      message: 'No scoped files are staged for commit.',
      staging,
      diffStat: '',
      whitespaceErrors: '',
    };
  }

  const wsRes = runGit(absRoot, ['diff', '--cached', '--check'], { allowFail: true });
  const statRes = runGit(absRoot, ['diff', '--cached', '--stat']);

  if (wsRes.status !== 0) {
    return {
      ok: false,
      code: 'WHITESPACE_DIFF_ERROR',
      message: 'Staged diff contains whitespace or conflict-marker errors.',
      staging,
      diffStat: statRes.stdout.trim(),
      whitespaceErrors: (wsRes.stdout + wsRes.stderr).trim(),
    };
  }

  return {
    ok: true,
    message: `Scoped diff verified (${staging.scopedStagedFiles.length} staged, ${staging.foreignWorkingFiles.length} foreign working file(s) preserved).`,
    staging,
    diffStat: statRes.stdout.trim(),
    whitespaceErrors: '',
  };
}

export function checkPrePushSafety(options: {
  repoRoot: string;
  remote?: string;
  branch?: string;
  skipFetch?: boolean;
  certifiedTag?: string;
  expectedCertifiedCommit?: string;
}): PrePushSafetyReport {
  const repoRoot = path.resolve(options.repoRoot);
  const remote = options.remote ?? 'origin';

  if (!options.skipFetch) {
    runGit(repoRoot, ['fetch', remote]);
  }

  const branchRes = runGit(repoRoot, ['rev-parse', '--abbrev-ref', 'HEAD']);
  const branch = options.branch ?? branchRes.stdout.trim();
  const localHead = runGit(repoRoot, ['rev-parse', 'HEAD']).stdout.trim();
  const remoteRef = `${remote}/${branch}`;

  if (branch === 'HEAD') {
    return {
      allowed: false,
      code: 'DETACHED_HEAD',
      message: 'Cannot push from detached HEAD.',
      remote,
      branch,
      localHead,
      remoteHead: null,
      ahead: 0,
      behind: 0,
      fastForwardOnly: false,
    };
  }

  const op = detectInProgressGitOp(repoRoot);
  if (op) {
    return {
      allowed: false,
      code: 'REBASE_OR_MERGE_IN_PROGRESS',
      message: `Cannot push while Git operation is in progress: ${op}`,
      remote,
      branch,
      localHead,
      remoteHead: null,
      ahead: 0,
      behind: 0,
      fastForwardOnly: false,
    };
  }

  let certifiedTagCommit: string | null | undefined;
  if (options.certifiedTag) {
    certifiedTagCommit = getTagCommit(repoRoot, options.certifiedTag);
    if (
      options.expectedCertifiedCommit &&
      certifiedTagCommit !== options.expectedCertifiedCommit
    ) {
      return {
        allowed: false,
        code: 'CERTIFIED_TAG_MISMATCH',
        message: `Certified tag ${options.certifiedTag} moved from ${options.expectedCertifiedCommit} to ${certifiedTagCommit ?? 'MISSING'}.`,
        remote,
        branch,
        localHead,
        remoteHead: null,
        ahead: 0,
        behind: 0,
        fastForwardOnly: false,
        certifiedTag: options.certifiedTag,
        certifiedTagCommit,
      };
    }
  }

  const remoteHeadRes = runGit(repoRoot, ['rev-parse', '--verify', remoteRef], { allowFail: true });
  if (remoteHeadRes.status !== 0) {
    return {
      allowed: false,
      code: 'NON_FAST_FORWARD',
      message: `Remote tracking ref ${remoteRef} does not exist locally. Verify remote before pushing.`,
      remote,
      branch,
      localHead,
      remoteHead: null,
      ahead: 0,
      behind: 0,
      fastForwardOnly: false,
      certifiedTag: options.certifiedTag,
      certifiedTagCommit,
    };
  }

  const remoteHead = remoteHeadRes.stdout.trim();
  const lr = runGit(repoRoot, ['rev-list', '--left-right', '--count', `${remoteRef}...HEAD`]);
  const [behindStr, aheadStr] = lr.stdout.trim().split(/\s+/);
  const behind = Number(behindStr) || 0;
  const ahead = Number(aheadStr) || 0;

  const ancRes = runGit(repoRoot, ['merge-base', '--is-ancestor', remoteHead, localHead], {
    allowFail: true,
  });
  const isFastForward = ancRes.status === 0;

  if (behind > 0 || !isFastForward) {
    return {
      allowed: false,
      code: 'REMOTE_ADVANCED',
      message: `Remote ${remoteRef} advanced (behind=${behind}, ahead=${ahead}, fastForward=${isFastForward}). Safe stop: no force push, rebase, or reset performed.`,
      remote,
      branch,
      localHead,
      remoteHead,
      ahead,
      behind,
      fastForwardOnly: false,
      certifiedTag: options.certifiedTag,
      certifiedTagCommit,
    };
  }

  return {
    allowed: true,
    message: `Fast-forward push allowed (ahead=${ahead}, behind=0).`,
    remote,
    branch,
    localHead,
    remoteHead,
    ahead,
    behind,
    fastForwardOnly: true,
    certifiedTag: options.certifiedTag,
    certifiedTagCommit,
  };
}

export function safeFastForwardPush(options: {
  repoRoot: string;
  remote?: string;
  branch?: string;
  dryRun?: boolean;
  skipFetch?: boolean;
  certifiedTag?: string;
  expectedCertifiedCommit?: string;
}): SafePushResult {
  const dryRun = Boolean(options.dryRun);
  const report = checkPrePushSafety(options);
  if (!report.allowed) {
    return { pushed: false, dryRun, report };
  }

  const pushArgs = ['push'];
  if (dryRun) pushArgs.push('--dry-run');
  pushArgs.push(report.remote, report.branch);

  const res = runGit(path.resolve(options.repoRoot), pushArgs, { allowFail: true });
  if (res.status !== 0) {
    return {
      pushed: false,
      dryRun,
      report: {
        ...report,
        allowed: false,
        code: 'NON_FAST_FORWARD',
        message: `git push rejected: ${res.stderr.trim() || res.stdout.trim()}`,
      },
      output: (res.stdout + res.stderr).trim(),
    };
  }

  return {
    pushed: !dryRun,
    dryRun,
    report,
    output: (res.stdout + res.stderr).trim(),
  };
}
