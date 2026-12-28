import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CanonicalBatchError,
  applyCanonicalBatch,
  type RecordPatchOp,
} from '@/lib/governance/canonicalBatchApplier';
import {
  GitSafetyError,
  checkPrePushSafety,
  checkTargetedPreCommitDiff,
  safeFastForwardPush,
  stageOnlyScopedFiles,
} from '@/lib/governance/canonicalGitGuard';
import {
  CanonicalSafetyError,
  PROTECTED_CANONICAL_FILES,
  acquireCanonicalLock,
  computeFileSha256,
  getLockFilePath,
  releaseCanonicalLock,
  safeWriteCanonicalJson,
  type SafetyLogEntry,
} from '@/lib/governance/canonicalSafeWriter';

const tempDirs: string[] = [];

function makeTempDir(prefix = 'canonical-safety-118-'): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function readLogEntries(logPath: string): SafetyLogEntry[] {
  if (!fs.existsSync(logPath)) return [];
  return fs
    .readFileSync(logPath, 'utf8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as SafetyLogEntry);
}

function git(cwd: string, args: string[]): string {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function initTempGitRepo(dir: string): void {
  git(dir, ['init', '-b', 'main']);
  git(dir, ['config', 'user.email', 'test@example.com']);
  git(dir, ['config', 'user.name', 'Test Agent']);
}

function makeDeadPid(): Promise<number> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', 'process.exit(0)']);
    const pid = child.pid;
    child.on('error', reject);
    child.on('close', () => {
      if (!pid) reject(new Error('No child PID'));
      else resolve(pid);
    });
  });
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const d = tempDirs.pop()!;
    fs.rmSync(d, { recursive: true, force: true });
  }
});

describe('AG-DICT-CANONICAL-SAFETY-118 — single-writer lock, Git guard, and batch applier', () => {
  it('1) two real OS processes racing on the same JSON file yield strictly 1 success and 1 safe rejection', async () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'lexemes.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    const initial = [
      { id: 'L-1', form: 'псы', dialect: 'COMMON', pos: 'noun', partOfSpeech: 'noun' },
      { id: 'L-2', form: 'мафэ', dialect: 'ADY', pos: 'noun', partOfSpeech: 'noun' },
    ];
    fs.writeFileSync(targetPath, JSON.stringify(initial), 'utf8');
    const baseSha = computeFileSha256(targetPath);

    const moduleUrl = pathToFileURL(
      path.resolve(process.cwd(), 'src/lib/governance/canonicalSafeWriter.ts'),
    ).href;
    const workerPath = path.join(tmp, 'race-worker.ts');
    fs.writeFileSync(
      workerPath,
      [
        `import { safeWriteCanonicalJson } from ${JSON.stringify(moduleUrl)};`,
        'const [, , target, lockDir, logPath, owner, baseSha, newVal] = process.argv;',
        'try {',
        '  const res = safeWriteCanonicalJson({',
        '    targetPath: target,',
        '    lockDir,',
        '    logPath,',
        '    owner,',
        '    taskId: "race-118",',
        '    entityType: "lexeme",',
        '    expectedBaseSha256: baseSha,',
        '    repoRoot: process.cwd(),',
        '    transform: (rows: Array<Record<string, unknown>>) => {',
        '      const end = Date.now() + 300;',
        '      while (Date.now() < end) {}',
        '      return rows.map((r) => r.id === "L-1" ? { ...r, form: newVal } : r);',
        '    },',
        '  });',
        '  console.log(JSON.stringify({ ok: true, owner, shaAfter: res.shaAfter }));',
        '} catch (err: any) {',
        '  console.log(JSON.stringify({ ok: false, owner, code: err?.code ?? "UNKNOWN", message: err?.message }));',
        '}',
      ].join('\n'),
      'utf8',
    );

    const runWorker = (owner: string, newVal: string) =>
      new Promise<{ ok: boolean; owner: string; code?: string; shaAfter?: string }>((resolve, reject) => {
        const child = spawn(
          process.execPath,
          ['--import', 'tsx', workerPath, targetPath, lockDir, logPath, owner, baseSha, newVal],
          { stdio: ['ignore', 'pipe', 'pipe'] },
        );
        let stdout = '';
        let stderr = '';
        child.stdout.on('data', (d) => (stdout += d.toString()));
        child.stderr.on('data', (d) => (stderr += d.toString()));
        child.on('error', reject);
        child.on('close', (code) => {
          if (code !== 0) {
            reject(new Error(`Worker ${owner} exited ${code}: ${stderr}`));
            return;
          }
          resolve(JSON.parse(stdout.trim()));
        });
      });

    const [resA, resB] = await Promise.all([
      runWorker('agent-alpha', 'псы_A'),
      runWorker('agent-beta', 'псы_B'),
    ]);

    const winners = [resA, resB].filter((r) => r.ok);
    const losers = [resA, resB].filter((r) => !r.ok);
    expect(winners).toHaveLength(1);
    expect(losers).toHaveLength(1);
    expect(['LOCK_CONFLICT', 'SHA_MISMATCH']).toContain(losers[0].code);

    const finalData = JSON.parse(fs.readFileSync(targetPath, 'utf8')) as Array<{ id: string; form: string }>;
    const expectedForm = winners[0].owner === 'agent-alpha' ? 'псы_A' : 'псы_B';
    expect(finalData.find((r) => r.id === 'L-1')?.form).toBe(expectedForm);

    const leftoverTmp = fs.readdirSync(tmp).filter((f) => f.includes('.tmp.'));
    expect(leftoverTmp).toHaveLength(0);

    const entries = readLogEntries(logPath);
    expect(entries.some((e) => e.event === 'WRITE_SUCCESS' && e.owner === winners[0].owner)).toBe(true);
    expect(entries.some((e) => e.event === 'LOCK_CONFLICT' || e.event === 'WRITE_REJECTED')).toBe(true);
  }, 20000);

  it('2) rejects stale base SHA-256 and keeps newer file content untouched', () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'roots.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    fs.writeFileSync(targetPath, JSON.stringify([{ id: 'R-1', form: 'псы' }]), 'utf8');
    const staleSha = computeFileSha256(targetPath);

    // Concurrent agent updates the file on disk
    const newerContent = JSON.stringify([{ id: 'R-1', form: 'псынэ' }]);
    fs.writeFileSync(targetPath, newerContent, 'utf8');
    const newerSha = computeFileSha256(targetPath);

    let caught: CanonicalSafetyError | null = null;
    try {
      safeWriteCanonicalJson({
        targetPath,
        lockDir,
        logPath,
        owner: 'stale-agent',
        entityType: 'root',
        expectedBaseSha256: staleSha,
        transform: (rows: Array<{ id: string; form: string }>) =>
          rows.map((r) => ({ ...r, form: 'OVERWRITE_ATTEMPT' })),
      });
    } catch (err) {
      caught = err as CanonicalSafetyError;
    }

    expect(caught).toBeInstanceOf(CanonicalSafetyError);
    expect(caught?.code).toBe('SHA_MISMATCH');
    expect(computeFileSha256(targetPath)).toBe(newerSha);
    expect(fs.readFileSync(targetPath, 'utf8')).toBe(newerContent);
  });

  it('3) rejects batch update when expectedOldValue does not match current disk value', () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'concepts.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    fs.writeFileSync(
      targetPath,
      JSON.stringify([{ id: 'WATER', tr: 'su', status: 'active' }]),
      'utf8',
    );
    const beforeSha = computeFileSha256(targetPath);

    let caught: CanonicalBatchError | CanonicalSafetyError | null = null;
    try {
      applyCanonicalBatch({
        batchId: 'b-mismatch',
        entityType: 'concept',
        targetPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['tr'],
        operations: [
          {
            id: 'WATER',
            updates: [{ path: 'tr', expectedOldValue: 'yanlis_eski_deger', newValue: 'su, pınar' }],
          },
        ],
      });
    } catch (err) {
      caught = err as CanonicalBatchError;
    }

    expect(caught).toBeInstanceOf(CanonicalBatchError);
    expect(caught?.code).toBe('EXPECTED_VALUE_MISMATCH');
    expect(computeFileSha256(targetPath)).toBe(beforeSha);
  });

  it('4) rejects malformed JSON serialization and schema violations without modifying target file', () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'lexemes.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    fs.writeFileSync(
      targetPath,
      JSON.stringify([{ id: 'L-1', form: 'псы', dialect: 'COMMON', pos: 'noun', partOfSpeech: 'noun' }]),
      'utf8',
    );
    const beforeSha = computeFileSha256(targetPath);

    // Malformed JSON output from custom serializer
    expect(() =>
      safeWriteCanonicalJson({
        targetPath,
        lockDir,
        logPath,
        owner: 'bad-serializer',
        entityType: 'lexeme',
        transform: (d) => d,
        serialize: () => '{broken json',
      }),
    ).toThrow(CanonicalSafetyError);
    expect(computeFileSha256(targetPath)).toBe(beforeSha);

    // Duplicate ID schema violation
    let schemaErr: CanonicalSafetyError | null = null;
    try {
      safeWriteCanonicalJson({
        targetPath,
        lockDir,
        logPath,
        owner: 'bad-schema',
        entityType: 'lexeme',
        transform: (rows: Array<Record<string, unknown>>) => [...rows, { ...rows[0] }],
      });
    } catch (err) {
      schemaErr = err as CanonicalSafetyError;
    }
    expect(schemaErr?.code).toBe('SCHEMA_VALIDATION_FAILED');
    expect(computeFileSha256(targetPath)).toBe(beforeSha);

    // Forbidden frequency field schema violation
    let freqErr: CanonicalSafetyError | null = null;
    try {
      safeWriteCanonicalJson({
        targetPath,
        lockDir,
        logPath,
        owner: 'bad-freq',
        entityType: 'lexeme',
        transform: (rows: Array<Record<string, unknown>>) => [{ ...rows[0], corpusFrequency: 10 }],
      });
    } catch (err) {
      freqErr = err as CanonicalSafetyError;
    }
    expect(freqErr?.code).toBe('SCHEMA_VALIDATION_FAILED');
    expect(computeFileSha256(targetPath)).toBe(beforeSha);
  });

  it('5) failed transform leaves canonical file unchanged, removes temp files, and releases lock', () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'morphemes.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    fs.writeFileSync(targetPath, JSON.stringify([{ id: 'M-1', form: 'гъэ-' }]), 'utf8');
    const beforeSha = computeFileSha256(targetPath);

    expect(() =>
      safeWriteCanonicalJson({
        targetPath,
        lockDir,
        logPath,
        owner: 'crash-agent',
        entityType: 'morpheme',
        transform: () => {
          throw new Error('simulated mid-write crash');
        },
      }),
    ).toThrow(/simulated mid-write crash/);

    expect(computeFileSha256(targetPath)).toBe(beforeSha);
    expect(fs.existsSync(getLockFilePath(targetPath, lockDir))).toBe(false);
    expect(fs.readdirSync(tmp).filter((f) => f.includes('.tmp.'))).toHaveLength(0);
    expect(readLogEntries(logPath).some((e) => e.event === 'WRITE_REJECTED')).toBe(true);
  });

  it('6) atomic write preserves compact and indent-2 formatting with verified post-write SHA-256', () => {
    const tmp = makeTempDir();
    const compactPath = path.join(tmp, 'compact.json');
    const prettyPath = path.join(tmp, 'pretty.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    fs.writeFileSync(compactPath, JSON.stringify([{ id: 'R-1', form: 'псы' }]), 'utf8');
    const res1 = safeWriteCanonicalJson({
      targetPath: compactPath,
      lockDir,
      logPath,
      owner: 'fmt-agent',
      entityType: 'root',
      transform: (rows: Array<{ id: string; form: string; note?: string }>) =>
        rows.map((r) => ({ ...r, note: 'ok' })),
    });
    const out1 = fs.readFileSync(compactPath, 'utf8');
    expect(out1.includes('\n')).toBe(false);
    expect(computeFileSha256(compactPath)).toBe(res1.shaAfter);

    fs.writeFileSync(prettyPath, JSON.stringify([{ id: 'R-1', form: 'псы' }], null, 2) + '\n', 'utf8');
    const res2 = safeWriteCanonicalJson({
      targetPath: prettyPath,
      lockDir,
      logPath,
      owner: 'fmt-agent',
      entityType: 'root',
      transform: (rows: Array<{ id: string; form: string; note?: string }>) =>
        rows.map((r) => ({ ...r, note: 'ok' })),
    });
    const out2 = fs.readFileSync(prettyPath, 'utf8');
    expect(out2.startsWith('[\n  {')).toBe(true);
    expect(out2.endsWith('\n')).toBe(true);
    expect(computeFileSha256(prettyPath)).toBe(res2.shaAfter);
  });

  it('7) Git guard stages only scoped files and refuses commit if foreign agent files are staged', () => {
    const repo = makeTempDir('git-scope-118-');
    initTempGitRepo(repo);

    fs.writeFileSync(path.join(repo, 'data.json'), '{"v":1}\n', 'utf8');
    fs.writeFileSync(path.join(repo, 'Footer.tsx'), 'export const F = 1;\n', 'utf8');
    git(repo, ['add', 'data.json', 'Footer.tsx']);
    git(repo, ['commit', '-m', 'init']);

    // Simulate task edit + foreign agent edit + foreign untracked file
    fs.writeFileSync(path.join(repo, 'data.json'), '{"v":2}\n', 'utf8');
    fs.writeFileSync(path.join(repo, 'Footer.tsx'), 'export const F = 2;\n', 'utf8');
    fs.writeFileSync(path.join(repo, 'other_notes.md'), 'foreign draft\n', 'utf8');

    const staged = stageOnlyScopedFiles(repo, ['data.json']);
    expect(staged.scopedStagedFiles).toEqual(['data.json']);
    expect(staged.foreignStagedFiles).toEqual([]);
    expect(staged.foreignWorkingFiles).toEqual(['Footer.tsx', 'other_notes.md']);

    const diffOk = checkTargetedPreCommitDiff(repo, ['data.json']);
    expect(diffOk.ok).toBe(true);

    // Manually stage foreign file -> guard must refuse without resetting it
    git(repo, ['add', 'Footer.tsx']);
    const diffBad = checkTargetedPreCommitDiff(repo, ['data.json']);
    expect(diffBad.ok).toBe(false);
    expect(diffBad.code).toBe('FOREIGN_FILE_STAGED');

    expect(() => stageOnlyScopedFiles(repo, ['data.json'])).toThrow(GitSafetyError);
    // Foreign edits remain intact on disk
    expect(fs.readFileSync(path.join(repo, 'Footer.tsx'), 'utf8')).toBe('export const F = 2;\n');
    expect(fs.readFileSync(path.join(repo, 'other_notes.md'), 'utf8')).toBe('foreign draft\n');
  }, 60_000);

  it('8) Git remote-ahead check safely stops non-fast-forward push without rebase, reset, or force push', () => {
    const root = makeTempDir('git-remote-118-');
    const bare = path.join(root, 'origin.git');
    const agentA = path.join(root, 'agentA');
    const agentB = path.join(root, 'agentB');

    fs.mkdirSync(bare);
    git(bare, ['init', '--bare', '-b', 'main']);

    git(root, ['clone', bare, agentA]);
    git(agentA, ['config', 'user.email', 'a@example.com']);
    git(agentA, ['config', 'user.name', 'Agent A']);
    fs.writeFileSync(path.join(agentA, 'data.json'), '{"v":1}\n', 'utf8');
    git(agentA, ['add', 'data.json']);
    git(agentA, ['commit', '-m', 'base']);
    git(agentA, ['push', '-u', 'origin', 'main']);

    git(root, ['clone', bare, agentB]);
    git(agentB, ['config', 'user.email', 'b@example.com']);
    git(agentB, ['config', 'user.name', 'Agent B']);

    // Agent A advances remote
    fs.writeFileSync(path.join(agentA, 'data.json'), '{"v":2,"by":"A"}\n', 'utf8');
    git(agentA, ['add', 'data.json']);
    git(agentA, ['commit', '-m', 'commit by A']);
    const pushA = safeFastForwardPush({ repoRoot: agentA });
    expect(pushA.pushed).toBe(true);
    expect(pushA.report.fastForwardOnly).toBe(true);
    const remoteHeadAfterA = git(bare, ['rev-parse', 'main']);

    // Agent B commits locally without pulling
    fs.writeFileSync(path.join(agentB, 'data.json'), '{"v":2,"by":"B"}\n', 'utf8');
    git(agentB, ['add', 'data.json']);
    git(agentB, ['commit', '-m', 'commit by B']);
    const localHeadB = git(agentB, ['rev-parse', 'HEAD']);

    const checkB = checkPrePushSafety({ repoRoot: agentB });
    expect(checkB.allowed).toBe(false);
    expect(checkB.code).toBe('REMOTE_ADVANCED');
    expect(checkB.behind).toBe(1);

    const pushB = safeFastForwardPush({ repoRoot: agentB });
    expect(pushB.pushed).toBe(false);
    expect(pushB.report.code).toBe('REMOTE_ADVANCED');
    // Neither remote nor local branch was overwritten/rebased/reset
    expect(git(bare, ['rev-parse', 'main'])).toBe(remoteHeadAfterA);
    expect(git(agentB, ['rev-parse', 'HEAD'])).toBe(localHeadB);
  }, 60_000);

  it('9) records lock owner metadata while active and writes structured JSONL audit entries', () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'lexemes.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');
    fs.writeFileSync(targetPath, JSON.stringify([{ id: 'L-1', form: 'псы' }]), 'utf8');

    const handle = acquireCanonicalLock({
      targetPath,
      owner: 'monika-session',
      taskId: 'TASK-118-TEST',
      lockDir,
      logPath,
      headCommit: 'e0097b9494b4f94fec651f14c6da21d48af7a0d3',
    });

    const onDisk = JSON.parse(fs.readFileSync(handle.lockPath, 'utf8'));
    expect(onDisk.owner).toBe('monika-session');
    expect(onDisk.taskId).toBe('TASK-118-TEST');
    expect(onDisk.pid).toBe(process.pid);
    expect(onDisk.hostname).toBe(os.hostname());
    expect(onDisk.headCommit).toBe('e0097b9494b4f94fec651f14c6da21d48af7a0d3');
    expect(Date.parse(onDisk.expiresAt)).toBeGreaterThan(Date.parse(onDisk.acquiredAt));

    // Active live lock owned by live PID cannot be stolen
    expect(() =>
      acquireCanonicalLock({ targetPath, owner: 'intruder', lockDir, logPath }),
    ).toThrow(CanonicalSafetyError);

    expect(releaseCanonicalLock(handle, logPath)).toBe(true);
    const events = readLogEntries(logPath).map((e) => e.event);
    expect(events).toContain('LOCK_ACQUIRED');
    expect(events).toContain('LOCK_CONFLICT');
    expect(events).toContain('LOCK_RELEASED');
  });

  it('10) recovers expired, dead-PID orphaned, and old corrupt locks safely', async () => {
    const tmp = makeTempDir();
    const targetPath = path.join(tmp, 'roots.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');
    fs.mkdirSync(lockDir, { recursive: true });
    fs.writeFileSync(targetPath, JSON.stringify([{ id: 'R-1', form: 'псы' }]), 'utf8');
    const lockPath = getLockFilePath(targetPath, lockDir);

    // 10a) Expired TTL lock
    fs.writeFileSync(
      lockPath,
      JSON.stringify({
        lockId: 'expired-1',
        owner: 'old-agent',
        pid: process.pid,
        hostname: os.hostname(),
        targetPath,
        acquiredAt: '2020-01-01T00:00:00.000Z',
        expiresAt: '2020-01-01T00:05:00.000Z',
        ttlMs: 300000,
        headCommit: null,
      }),
      'utf8',
    );
    const r1 = safeWriteCanonicalJson({
      targetPath,
      lockDir,
      logPath,
      owner: 'recover-ttl',
      entityType: 'root',
      transform: (rows: Array<{ id: string; form: string }>) =>
        rows.map((r) => ({ ...r, form: 'псы1' })),
    });
    expect(r1.ok).toBe(true);

    // 10b) Dead-PID orphaned lock with future TTL
    const deadPid = await makeDeadPid();
    fs.writeFileSync(
      lockPath,
      JSON.stringify({
        lockId: 'orphan-1',
        owner: 'crashed-agent',
        pid: deadPid,
        hostname: os.hostname(),
        targetPath,
        acquiredAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 600_000).toISOString(),
        ttlMs: 600_000,
        headCommit: null,
      }),
      'utf8',
    );
    const r2 = safeWriteCanonicalJson({
      targetPath,
      lockDir,
      logPath,
      owner: 'recover-orphan',
      entityType: 'root',
      transform: (rows: Array<{ id: string; form: string }>) =>
        rows.map((r) => ({ ...r, form: 'псы2' })),
    });
    expect(r2.ok).toBe(true);

    // 10c) Old corrupt lock file
    fs.writeFileSync(lockPath, '{corrupt', 'utf8');
    const oldDate = new Date(Date.now() - 30_000);
    fs.utimesSync(lockPath, oldDate, oldDate);
    const r3 = safeWriteCanonicalJson({
      targetPath,
      lockDir,
      logPath,
      owner: 'recover-corrupt',
      entityType: 'root',
      corruptGraceMs: 1000,
      transform: (rows: Array<{ id: string; form: string }>) =>
        rows.map((r) => ({ ...r, form: 'псы3' })),
    });
    expect(r3.ok).toBe(true);

    const recovered = readLogEntries(logPath).filter((e) => e.event === 'STALE_LOCK_RECOVERED');
    expect(recovered).toHaveLength(3);
  });

  it('11) batch applier handles 25-record batch across lexeme/concept/root/morpheme and enforces guardrails', () => {
    const tmp = makeTempDir();
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');

    // 25-record lexeme batch
    const lexPath = path.join(tmp, 'lexemes.json');
    const lexRows = Array.from({ length: 30 }, (_, i) => ({
      id: `L-${i + 1}`,
      form: `с${i + 1}`,
      dialect: 'KBD',
      pos: 'noun',
      partOfSpeech: 'noun',
      notes: 'old',
    }));
    fs.writeFileSync(lexPath, JSON.stringify(lexRows), 'utf8');

    const ops25: RecordPatchOp[] = Array.from({ length: 25 }, (_, i) => ({
      id: `L-${i + 1}`,
      updates: [{ path: 'notes', expectedOldValue: 'old', newValue: `verified-${i + 1}` }],
    }));

    const dry = applyCanonicalBatch({
      batchId: 'B25-DRY',
      entityType: 'lexeme',
      targetPath: lexPath,
      lockDir,
      logPath,
      owner: 'monika',
      allowedFields: ['notes'],
      operations: ops25,
      dryRun: true,
    });
    expect(dry.dryRun).toBe(true);
    expect(dry.appliedRecords).toBe(25);
    expect(dry.shaBefore).toBe(dry.shaAfter);

    const res = applyCanonicalBatch({
      batchId: 'B25',
      entityType: 'lexeme',
      targetPath: lexPath,
      lockDir,
      logPath,
      owner: 'monika',
      allowedFields: ['notes'],
      operations: ops25,
    });
    expect(res.ok).toBe(true);
    expect(res.commitReady).toBe(true);
    expect(res.appliedRecords).toBe(25);
    expect(res.appliedFieldsCount).toBe(25);
    expect(res.shaAfter).not.toBe(res.shaBefore);

    // Whitelist rejection
    expect(() =>
      applyCanonicalBatch({
        batchId: 'B-DISALLOWED',
        entityType: 'lexeme',
        targetPath: lexPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['notes'],
        operations: [{ id: 'L-1', updates: [{ path: 'form', expectedOldValue: 'с1', newValue: 'X' }] }],
      }),
    ).toThrow(CanonicalBatchError);

    // Max batch size (50) rejection
    const ops51: RecordPatchOp[] = Array.from({ length: 51 }, (_, i) => ({
      id: `L-${i + 1}`,
      updates: [{ path: 'notes', expectedOldValue: 'old', newValue: 'x' }],
    }));
    expect(() =>
      applyCanonicalBatch({
        batchId: 'B-TOO-BIG',
        entityType: 'lexeme',
        targetPath: lexPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['notes'],
        operations: ops51,
      }),
    ).toThrow(CanonicalBatchError);

    // Duplicate target ID rejection
    expect(() =>
      applyCanonicalBatch({
        batchId: 'B-DUP',
        entityType: 'lexeme',
        targetPath: lexPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['notes'],
        operations: [
          { id: 'L-26', updates: [{ path: 'notes', expectedOldValue: 'old', newValue: 'a' }] },
          { id: 'L-26', updates: [{ path: 'notes', expectedOldValue: 'old', newValue: 'b' }] },
        ],
      }),
    ).toThrow(CanonicalBatchError);

    // concept, root, morpheme entity support
    const conceptPath = path.join(tmp, 'concepts.json');
    fs.writeFileSync(conceptPath, JSON.stringify([{ id: 'SEA', tr: 'deniz', status: 'active' }]), 'utf8');
    expect(
      applyCanonicalBatch({
        batchId: 'B-CONCEPT',
        entityType: 'concept',
        targetPath: conceptPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['tr'],
        operations: [{ id: 'SEA', updates: [{ path: 'tr', expectedOldValue: 'deniz', newValue: 'deniz, derya' }] }],
      }).appliedFieldsCount,
    ).toBe(1);

    const rootPath = path.join(tmp, 'roots.json');
    fs.writeFileSync(rootPath, JSON.stringify([{ id: 'R-EB', form: 'Ӏэб', primaryMeaning: 'old' }]), 'utf8');
    expect(
      applyCanonicalBatch({
        batchId: 'B-ROOT',
        entityType: 'root',
        targetPath: rootPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['primaryMeaning'],
        operations: [
          { id: 'R-EB', updates: [{ path: 'primaryMeaning', expectedOldValue: 'old', newValue: 'el uzatmak' }] },
        ],
      }).appliedFieldsCount,
    ).toBe(1);

    const morphPath = path.join(tmp, 'morphemes_v2.json');
    fs.writeFileSync(morphPath, JSON.stringify([{ id: 'M-1', form: 'гъэ-', notes: 'a' }]), 'utf8');
    expect(
      applyCanonicalBatch({
        batchId: 'B-MORPH',
        entityType: 'morpheme',
        targetPath: morphPath,
        lockDir,
        logPath,
        owner: 'monika',
        allowedFields: ['notes'],
        operations: [{ id: 'M-1', updates: [{ path: 'notes', expectedOldValue: 'a', newValue: 'ettirgen' }] }],
      }).appliedFieldsCount,
    ).toBe(1);
  });

  it('12) protected canonical inventory lists 11 existing files readable strictly read-only', () => {
    expect(PROTECTED_CANONICAL_FILES).toHaveLength(11);
    for (const rel of PROTECTED_CANONICAL_FILES) {
      const abs = path.join(process.cwd(), rel);
      expect(fs.existsSync(abs), rel).toBe(true);
      const sha = computeFileSha256(abs);
      expect(sha).toMatch(/^[0-9A-F]{64}$/);
    }
  });
});
