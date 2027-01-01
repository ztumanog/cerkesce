import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { InflectionHandler } from '@/domain/linguistic/InflectionHandler';
import { createMorphemeReferenceRegistry } from '@/domain/linguistic/MorphemeReferenceContract';
import type { HoldMorphemeV2, MorphemeV2Record } from '@/domain/linguistic/MorphemeV2';

const ROOT = process.cwd();
const V1_PATH = path.join(ROOT, 'public', 'data', 'linguistic', 'morphemes.json');
const V2_PATH = path.join(ROOT, 'public', 'data', 'linguistic', 'morphemes_v2.json');
const BUILDER_PATH = path.join(ROOT, 'scripts', 'build_morphemes_v2.mjs');

const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf-8')) as Array<{ id: string; form: string; type: 'lexical' | 'grammatical' }>;
const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf-8')) as MorphemeV2Record[];

function sha256(filePath: string): string {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').toUpperCase();
}

describe('AG-DICT-GRAPH-M3-RESOLUTION-050 — M3 Tüketici Güvenliği ve Builder Koruması', () => {
  const registry = createMorphemeReferenceRegistry(v2, v1);
  const sampleRoots = [{ id: 'R-TEST', form: 'кӀуэ' }];

  it('1) InflectionHandler mevcut V1 çekim davranışını birebir korur', () => {
    const handler = new InflectionHandler(sampleRoots, [{ id: 'M-N', form: 'н', type: 'grammatical' }]);
    const out = handler.inflect({ rootId: 'R-TEST', morphemeIds: ['M-N'], rule: 'suffix' });
    expect(out.form).toBe('кӀуэн');
    expect(out.components).toEqual(['кӀуэ', 'н']);
    expect(out.confidence).toBe(1);
    expect(out.unresolvedMorphemeIds).toBeUndefined();
    expect(out.contractIssues).toBeUndefined();
  });

  it('2) Eksik morfem kimliği registry olmadan da sessizce düşürülmez (unresolvedMorphemeIds)', () => {
    const handler = new InflectionHandler(sampleRoots, [{ id: 'M-N', form: 'н', type: 'grammatical' }]);
    const out = handler.inflect({ rootId: 'R-TEST', morphemeIds: ['M-N', 'M-NONEXISTENT-XYZ'], rule: 'suffix' });
    expect(out.form).toBe('кӀуэн');
    expect(out.confidence).toBe(0.5);
    expect(out.unresolvedMorphemeIds).toEqual(['M-NONEXISTENT-XYZ']);
  });

  it('3) V2-only ADY morfemleri V1-only handler üzerinde V1_CONSUMER_WOULD_DROP_V2_ID ile görünür kılınır', () => {
    const v1OnlyHandler = new InflectionHandler(sampleRoots, v1, {}, registry);
    const v2OnlyIds = ['M-MY-NEG', 'M-SHWO-2PL-ADY', 'M-MA-3SG-ADY', 'M-FE-BEN-ADY'];
    const out = v1OnlyHandler.inflect({
      rootId: 'R-TEST',
      morphemeIds: v2OnlyIds,
      rule: 'prefix',
      dialect: 'adyghe',
    });
    expect(out.unresolvedMorphemeIds).toEqual(v2OnlyIds);
    expect(out.contractIssues?.every((i) => i.code === 'V1_CONSUMER_WOULD_DROP_V2_ID')).toBe(true);
    expect(out.contractIssues?.length).toBe(4);
  });

  it('4) PROPOSED ve HOLD (sentetik R-GE fikstürü) kimlikleri engellenir ve uygulanmaz', () => {
    const syntheticHold: HoldMorphemeV2 = {
      idStatus: 'HOLD',
      id: null,
      legacyId: 'R-GE',
      legacyIds: ['R-GE'],
      proposedId: null,
      holdReason: 'Sentetik HOLD güvenlik fikstürü (canlı HOLD=0 sonrası koruma testi).',
      equivalenceStatus: 'UNVERIFIED',
      expertDecision: 'REQUIRED',
      form: 'гэ',
      gloss: 'sentetik hold',
      legacy: { id: 'R-GE', type: 'prefix' },
    };
    const registryWithHold = createMorphemeReferenceRegistry([...v2, syntheticHold], v1);
    const handler = new InflectionHandler(sampleRoots, v1, {}, registryWithHold);
    const proposed = v2.find((r) => r.idStatus === 'PROPOSED');
    expect(proposed && proposed.idStatus === 'PROPOSED').toBe(true);
    const proposedLegacyId = proposed && proposed.idStatus === 'PROPOSED' ? proposed.legacyId : '';
    const out = handler.inflect({
      rootId: 'R-TEST',
      morphemeIds: [proposedLegacyId, 'R-GE'],
      rule: 'prefix',
    });
    expect(out.form).toBe('кӀуэ');
    expect(out.unresolvedMorphemeIds).toEqual([proposedLegacyId, 'R-GE']);
    expect(out.contractIssues?.map((i) => i.code)).toEqual([
      'PROPOSED_MORPHEME_FORBIDDEN',
      'HOLD_MORPHEME_FORBIDDEN',
    ]);
  });

  it('5) KBD/ADY lehçe ayrımı korunur (DIALECT_MISMATCH uygulanmaz)', () => {
    const handler = InflectionHandler.withV2ReadOnlyAdapter(sampleRoots, v2, {}, v1);
    const out = handler.inflect({
      rootId: 'R-TEST',
      morphemeIds: ['M-SHWO-2PL-ADY'],
      rule: 'prefix',
      dialect: 'kabardian',
    });
    expect(out.form).toBe('кӀуэ');
    expect(out.unresolvedMorphemeIds).toEqual(['M-SHWO-2PL-ADY']);
    expect(out.contractIssues?.some((i) => i.code === 'DIALECT_MISMATCH')).toBe(true);
  });

  it('6) withV2ReadOnlyAdapter onaylı V2-only morfemi bellek-içinde çözer (V1 dosyasına dokunmaz)', () => {
    const v1HashBefore = sha256(V1_PATH);
    const handler = InflectionHandler.withV2ReadOnlyAdapter(sampleRoots, v2, {}, v1);
    const out = handler.inflect({
      rootId: 'R-TEST',
      morphemeIds: ['M-SHWO-2PL-ADY'],
      rule: 'prefix',
      dialect: 'adyghe',
    });
    expect(out.confidence).toBe(1);
    expect(out.unresolvedMorphemeIds).toBeUndefined();
    expect(out.contractIssues).toBeUndefined();
    expect(out.components.length).toBe(2);
    expect(sha256(V1_PATH)).toBe(v1HashBefore);
  });

  it('7) build_morphemes_v2.mjs varsayılan olarak DRY_RUN çalışır ve kanonik V2 dosyasını değiştirmez', () => {
    const v2HashBefore = sha256(V2_PATH);
    const stdout = execFileSync(process.execPath, [BUILDER_PATH], { cwd: ROOT, encoding: 'utf-8' });
    const parsed = JSON.parse(stdout) as Record<string, unknown>;
    expect(parsed.mode).toBe('DRY_RUN');
    expect(parsed.existingRecords).toBe(1888);
    expect(parsed.wouldOverwriteExisting).toBe(true);
    expect(sha256(V2_PATH)).toBe(v2HashBefore);
  });

  it('8) build_morphemes_v2.mjs --write açık yetki ve doğru SHA-256 olmadan mevcut dosyanın üzerine yazmayı engeller', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'm3-builder-050-'));
    const tempOut = path.join(tmpDir, 'morphemes_v2_test.json');
    try {
      const sentinel = '[{"sentinel":true}]\n';
      fs.writeFileSync(tempOut, sentinel, 'utf-8');
      const sentinelSha = sha256(tempOut);

      // a) --allow-overwrite-curated eksik
      const res1 = spawnSync(process.execPath, [BUILDER_PATH, '--write', `--out=${tempOut}`], { cwd: ROOT, encoding: 'utf-8' });
      expect(res1.status).not.toBe(0);
      expect(fs.readFileSync(tempOut, 'utf-8')).toBe(sentinel);

      // b) --expected-existing-sha256 eksik
      const res2 = spawnSync(process.execPath, [BUILDER_PATH, '--write', '--allow-overwrite-curated', `--out=${tempOut}`], { cwd: ROOT, encoding: 'utf-8' });
      expect(res2.status).not.toBe(0);
      expect(fs.readFileSync(tempOut, 'utf-8')).toBe(sentinel);

      // c) yanlış SHA-256
      const res3 = spawnSync(process.execPath, [BUILDER_PATH, '--write', '--allow-overwrite-curated', `--expected-existing-sha256=${'0'.repeat(64)}`, `--out=${tempOut}`], { cwd: ROOT, encoding: 'utf-8' });
      expect(res3.status).not.toBe(0);
      expect(fs.readFileSync(tempOut, 'utf-8')).toBe(sentinel);

      // d) doğru yetki + doğru SHA-256 (yalnızca geçici dosya üzerinde başarılı)
      const res4 = spawnSync(process.execPath, [BUILDER_PATH, '--write', '--allow-overwrite-curated', `--expected-existing-sha256=${sentinelSha}`, `--out=${tempOut}`], { cwd: ROOT, encoding: 'utf-8' });
      expect(res4.status).toBe(0);
      const written = JSON.parse(fs.readFileSync(tempOut, 'utf-8')) as unknown[];
      expect(written.length).toBe(373);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
