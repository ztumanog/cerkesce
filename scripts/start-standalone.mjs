import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const STANDALONE_DIR = path.join(ROOT_DIR, '.next', 'standalone');
const SERVER_ENTRY = path.join(STANDALONE_DIR, 'server.js');
const SRC_PUBLIC = path.join(ROOT_DIR, 'public');
const DST_PUBLIC = path.join(STANDALONE_DIR, 'public');
const SRC_STATIC = path.join(ROOT_DIR, '.next', 'static');
const DST_STATIC = path.join(STANDALONE_DIR, '.next', 'static');

function fail(message, err) {
  console.error(`[start-standalone] ERROR: ${message}`);
  if (err) console.error(err);
  process.exit(1);
}

for (const [label, target] of [
  ['.next/standalone/server.js', SERVER_ENTRY],
  ['public/', SRC_PUBLIC],
  ['.next/static/', SRC_STATIC],
]) {
  if (!fs.existsSync(target)) {
    fail(`Missing ${label} (${target}). Run "npm run build" first.`);
  }
}

try {
  fs.mkdirSync(path.join(STANDALONE_DIR, '.next'), { recursive: true });
  if (fs.existsSync(DST_STATIC)) {
    fs.rmSync(DST_STATIC, { recursive: true, force: true });
  }
  fs.cpSync(SRC_STATIC, DST_STATIC, {
    recursive: true,
    force: true,
    preserveTimestamps: true,
  });

  fs.cpSync(SRC_PUBLIC, DST_PUBLIC, {
    recursive: true,
    force: true,
    preserveTimestamps: true,
  });
} catch (err) {
  fail('Failed to copy static/public assets into .next/standalone; server was NOT started.', err);
}

console.log('[start-standalone] Copied public/ and .next/static/ into .next/standalone/. Starting server...');

const child = spawn(process.execPath, [SERVER_ENTRY], {
  cwd: STANDALONE_DIR,
  env: process.env,
  stdio: 'inherit',
});

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('error', (err) => {
  fail('Failed to launch standalone server process.', err);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
