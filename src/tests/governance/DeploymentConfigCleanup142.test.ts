import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GET as getHealth } from '../../../app/api/health/route';
import robots from '../../../app/robots';
import sitemap from '../../../app/sitemap';

const ROOT = process.cwd();

function readText(rel: string): string {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

describe('AG-DICT-142 — Deployment Config Cleanup & cerkesce.org Consistency', () => {
  it('1) /api/health route HTTP 200, ok durum ve no-store header döndürür', async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    const json = (await res.json()) as Record<string, unknown>;
    expect(json.status).toBe('ok');
    expect(json.service).toBe('cerkesce-sozluk');
    expect(json.domain).toBe('cerkesce.org');
    expect(typeof json.timestamp).toBe('string');
  });

  it('2) robots.ts ve sitemap.ts https://cerkesce.org kullanır ve eski domain içermez', () => {
    const robotsCfg = robots();
    expect(robotsCfg.sitemap).toBe('https://cerkesce.org/sitemap.xml');
    expect(robotsCfg.rules).toEqual([
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ]);

    const entries = sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(10);
    for (const entry of entries) {
      expect(entry.url.startsWith('https://cerkesce.org/')).toBe(true);
      expect(entry.url).not.toContain('vercel.app');
      expect(entry.url).not.toContain('cerkesce.app');
      expect(entry.url).not.toContain('acikmektep.com');
    }
  });

  it('3) app/layout.tsx metadataBase, canonical ve openGraph cerkesce.org ile uyumludur', () => {
    const layout = readText('app/layout.tsx');
    expect(layout).toContain('metadataBase: new URL(SITE_URL)');
    expect(layout).toContain("canonical: '/'");
    expect(layout).toContain("url: 'https://cerkesce.org'");
    expect(layout).toContain('openGraph:');
    expect(layout).not.toContain('vercel.app');
    expect(layout).not.toContain('cerkesce.app');
  });

  it('4) .env.production ve .env.staging cerkesce.org kullanır, Vercel/cerkesce.app içermez', () => {
    const envProd = readText('.env.production');
    expect(envProd).toContain('NEXT_PUBLIC_APP_URL=https://cerkesce.org');
    expect(envProd).toContain('NEXT_PUBLIC_SITE_URL=https://cerkesce.org');
    expect(envProd).toContain('API_BASE_URL=https://cerkesce.org/api');
    expect(envProd).not.toContain('cerkesce.app');
    expect(envProd).not.toMatch(/vercel/i);

    const envStaging = readText('.env.staging');
    expect(envStaging).toContain('NEXT_PUBLIC_APP_URL=https://staging.cerkesce.org');
    expect(envStaging).toContain('NEXT_PUBLIC_SITE_URL=https://staging.cerkesce.org');
    expect(envStaging).toContain('API_BASE_URL=https://staging.cerkesce.org/api');
    expect(envStaging).not.toContain('cerkesce.app');
    expect(envStaging).not.toMatch(/vercel/i);
  });

  it('5) GitHub Actions iş akışlarında Vercel bağımlılığı ve main push auto-deploy yoktur', () => {
    const prodWf = readText('.github/workflows/production.yml');
    expect(prodWf).toContain('workflow_dispatch:');
    expect(prodWf).not.toMatch(/^\s*push:/m);

    for (const rel of [
      '.github/workflows/production.yml',
      '.github/workflows/staging.yml',
      '.github/workflows/rollback.yml',
      '.github/workflows/ci-cd.yml',
    ]) {
      const wf = readText(rel);
      expect(wf, rel).not.toContain('vercel-action');
      expect(wf, rel).not.toContain('VERCEL_TOKEN');
      expect(wf, rel).not.toContain('VERCEL_ORG_ID');
      expect(wf, rel).not.toContain('VERCEL_PROJECT_ID');
      expect(wf, rel).not.toContain('Deploy to Vercel');
      expect(wf, rel).not.toContain('Deploy (Vercel)');
    }
  });

  it('6) Android, Google Play ve Footer kimlik/sürüm sözleşmesi korunmuştur', () => {
    const cap = readText('capacitor.config.ts');
    expect(cap).toContain("appId: 'org.cerkesce.sozluk'");
    expect(cap).toContain("url: 'https://cerkesce.org'");

    const gradle = readText('android/app/build.gradle');
    expect(gradle).toContain('applicationId "org.cerkesce.sozluk"');
    expect(gradle).toContain('versionCode 2');
    expect(gradle).toContain('versionName "1.1"');

    const footer = readText('src/components/layout/Footer.tsx');
    expect(footer).toContain('https://play.google.com/store/apps/details?id=org.cerkesce.sozluk');
    expect(footer).toContain('https://acikkitap.com.tr');
    expect(footer).toContain('mailto:acikmektep@gmail.com');
  });

  it('7) production.smoke.test.ts cerkesce.org kullanır ve Vercel/cerkesce.com referansı içermez', () => {
    const smoke = readText('src/tests/smoke/production.smoke.test.ts');
    expect(smoke).toContain("'https://cerkesce.org'");
    expect(smoke).not.toContain('cerkescesozluk.vercel.app');
    expect(smoke).toContain('evaluateHealthCheckResponse');
    expect(smoke).toContain('pre_deploy_legacy_404');
    expect(smoke).toContain('invalid_http_response');
  });
});
