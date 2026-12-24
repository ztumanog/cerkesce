import { describe, it, expect, beforeAll } from 'vitest';
import { createSessionToken } from '../../lib/auth/session';
import { GET } from '../../../app/api/admin/cefr/inventory/route';

const SECRET = 'test-only-auth-secret-0123456789abcdef';
const URL_ = 'http://localhost/api/admin/cefr/inventory';

beforeAll(() => {
  process.env.AUTH_SECRET = SECRET;
  process.env.ADMIN_CURATION_SECRET = 'test-only-admin-secret-0123456789abcdef';
});

describe('CEFR-ADMIN-REGRESSION-CLOSE-001 auth', () => {
  it('oturumsuz istek 401 alır, rows dönmez', async () => {
    const res = await GET(new Request(URL_) as any);
    const body: any = await res.json().catch(() => ({}));
    expect(res.status).toBe(401);
    expect(body.rows).toBeUndefined();
  });

  it('üye (UYE) 403 alır, rows dönmez', async () => {
    const token = await createSessionToken('uye@test.local', 'UYE' as any, SECRET);
    const res = await GET(new Request(URL_, {
      headers: { cookie: `cerkesce_session=${token}` },
    }) as any);
    const body: any = await res.json().catch(() => ({}));
    expect(res.status).toBe(403);
    expect(body.rows).toBeUndefined();
  });

  it('yönetici (YONETICI) 200 alır, 849 kayıt döner, no-store', async () => {
    const token = await createSessionToken('admin@test.local', 'YONETICI', SECRET);
    const res = await GET(new Request(URL_, {
      headers: { cookie: `cerkesce_session=${token}` },
    }) as any);
    const body: any = await res.json();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(Array.isArray(body.rows)).toBe(true);
    expect(body.summary.recordCount).toBe(849);
  });
});
