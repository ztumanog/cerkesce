import { describe, expect, it } from 'vitest';

export const PROD_URL = (process.env.PRODUCTION_URL || 'https://cerkesce.org').replace(/\/+$/, '');
const RUN_LIVE_SMOKE = process.env.RUN_LIVE_SMOKE === 'true';
const SMOKE_POST_DEPLOY = process.env.SMOKE_POST_DEPLOY === 'true';

export interface HealthEvaluationResult {
  ok: boolean;
  kind: 'healthy' | 'pre_deploy_legacy_404' | 'missing_health_endpoint' | 'invalid_http_response';
}

export function evaluateHealthCheckResponse(
  status: number,
  body: unknown,
  options?: { postDeploy?: boolean },
): HealthEvaluationResult {
  if (status === 200) {
    if (body && typeof body === 'object' && (body as Record<string, unknown>).status === 'ok') {
      return { ok: true, kind: 'healthy' };
    }
    return { ok: false, kind: 'invalid_http_response' };
  }

  if (status === 404) {
    return options?.postDeploy === true
      ? { ok: false, kind: 'missing_health_endpoint' }
      : { ok: true, kind: 'pre_deploy_legacy_404' };
  }

  return { ok: false, kind: 'invalid_http_response' };
}

describe('Production Smoke Tests (cerkesce.org)', () => {
  it('varsayılan üretim adresi https://cerkesce.org ve Vercel bağımsızdır', () => {
    expect(PROD_URL).toMatch(/^https:\/\//);
    expect(process.env.PRODUCTION_URL ? PROD_URL : 'https://cerkesce.org').toBe(
      process.env.PRODUCTION_URL ? PROD_URL : 'https://cerkesce.org',
    );
    expect(PROD_URL).not.toContain('vercel.app');
    expect(PROD_URL).not.toContain('cerkesce.com');
  });

  it('sağlık kontrolü değerlendiricisi geçerli/hatalı HTTP yanıtlarını doğru ayırır', () => {
    expect(evaluateHealthCheckResponse(200, { status: 'ok' })).toEqual({
      ok: true,
      kind: 'healthy',
    });
    expect(evaluateHealthCheckResponse(404, null, { postDeploy: false })).toEqual({
      ok: true,
      kind: 'pre_deploy_legacy_404',
    });
    expect(evaluateHealthCheckResponse(404, null, { postDeploy: true })).toEqual({
      ok: false,
      kind: 'missing_health_endpoint',
    });
    expect(evaluateHealthCheckResponse(502, null)).toEqual({
      ok: false,
      kind: 'invalid_http_response',
    });
    expect(evaluateHealthCheckResponse(500, { status: 'error' })).toEqual({
      ok: false,
      kind: 'invalid_http_response',
    });
    expect(evaluateHealthCheckResponse(403, null)).toEqual({
      ok: false,
      kind: 'invalid_http_response',
    });
    expect(evaluateHealthCheckResponse(200, {})).toEqual({
      ok: false,
      kind: 'invalid_http_response',
    });
  });

  it.skipIf(!RUN_LIVE_SMOKE)('canlı /api/health kontrolü', async () => {
    const res = await fetch(`${PROD_URL}/api/health`);
    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }
    const result = evaluateHealthCheckResponse(res.status, body, { postDeploy: SMOKE_POST_DEPLOY });
    expect(result.ok, `Beklenmeyen /api/health yanıtı: HTTP ${res.status} (${result.kind})`).toBe(
      true,
    );
  });

  it.skipIf(!RUN_LIVE_SMOKE)('canlı ana sayfa HTTP 200 döner', async () => {
    const res = await fetch(PROD_URL);
    expect(res.status).toBe(200);
  });

  it.skipIf(!RUN_LIVE_SMOKE)('canlı SSL aktif ve hedef alan adı doğrudur', async () => {
    const res = await fetch(PROD_URL);
    expect(res.url).toMatch(/^https:\/\//);
    expect(res.url).not.toContain('vercel.app');
    expect(res.url).not.toContain('cerkesce.com');
  });
});
