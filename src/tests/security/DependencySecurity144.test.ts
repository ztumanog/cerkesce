import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('AG-DICT-144 — Dependency security, Dockerfile, and workflow guards', () => {
  it('removes unused legacy jest and @types/jest packages from package.json', () => {
    const pkg = JSON.parse(read('package.json')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    expect(pkg.dependencies?.jest).toBeUndefined();
    expect(pkg.devDependencies?.jest).toBeUndefined();
    expect(pkg.dependencies?.['@types/jest']).toBeUndefined();
    expect(pkg.devDependencies?.['@types/jest']).toBeUndefined();
  });

  it('defines safe transitive overrides for exceljs unzipper and uuid', () => {
    const pkg = JSON.parse(read('package.json')) as {
      overrides?: {
        exceljs?: {
          unzipper?: string;
          uuid?: string;
        };
      };
    };
    expect(pkg.overrides?.exceljs?.unzipper).toBe('^0.12.5');
    expect(pkg.overrides?.exceljs?.uuid).toBe('^11.1.1');
  });

  it('uses a multi-stage non-root runner Dockerfile without copying devDependencies', () => {
    const dockerfile = read('Dockerfile');
    expect(dockerfile).toContain('FROM node:24-alpine AS runner');
    expect(dockerfile).toContain('USER nextjs');
    expect(dockerfile).toContain('COPY --from=builder /app/public ./public');
    expect(dockerfile).toContain('COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./');
    expect(dockerfile).toContain('COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static');
    expect(dockerfile).not.toMatch(/COPY\s+--from=builder\s+\/app\/node_modules/);
  });

  it('keeps production and rollback workflows manual-only (workflow_dispatch) with deploy guards', () => {
    const prodWf = read('.github/workflows/production.yml');
    const rollbackWf = read('.github/workflows/rollback.yml');

    expect(prodWf).toContain('workflow_dispatch:');
    expect(prodWf).not.toMatch(/^\s*push:/m);
    expect(prodWf).toContain('Automated server deployment is disabled');

    expect(rollbackWf).toContain('workflow_dispatch:');
    expect(rollbackWf).not.toMatch(/^\s*push:/m);
    expect(rollbackWf).toContain('Automated rollback is disabled');
  });

  it('keeps Capacitor 8 CLI >= 8.7.2 (patched tar) and preserves Android/Next.js config invariants (AG-DICT-146)', () => {
    const pkg = JSON.parse(read('package.json')) as {
      devDependencies?: Record<string, string>;
    };
    const capCli = pkg.devDependencies?.['@capacitor/cli'] ?? '';
    expect(capCli).toMatch(/^\^8\.(7\.(?:[2-9]|\d{2,})|(?:[8-9]|\d{2,})\.\d+)/);

    const capConfig = read('capacitor.config.ts');
    expect(capConfig).toContain("appId: 'org.cerkesce.sozluk'");
    expect(capConfig).toContain("url: 'https://cerkesce.org'");

    const nextConfig = read('next.config.ts');
    expect(nextConfig).toContain("output: 'standalone'");
    expect(nextConfig).not.toContain("output: 'export'");

    const gradle = read('android/app/build.gradle');
    expect(gradle).toContain('applicationId "org.cerkesce.sozluk"');
    expect(gradle).toContain('versionCode 3');
    expect(gradle).toContain('versionName "1.2"');
  });
});
