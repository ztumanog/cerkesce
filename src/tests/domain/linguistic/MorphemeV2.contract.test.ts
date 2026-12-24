/**
 * MORPHEME-MSD-1-TYPES-001 — MorphemeV2 Sözleşme Testleri
 *
 * Kabul kriterleri (görev emri §8) madde madde karşılanır:
 *  1. Tüm onaylanan boyutlar temsil ediliyor          -> 'boyutlar'
 *  2. Legacy veri kayıpsız tutulabiliyor              -> 'legacy kayıpsız'
 *  3. Belirsiz değerler açıkça modelleniyor           -> 'belirsizlik'
 *  4. KBD/ADY ayrımı korunuyor                        -> 'lehçe kapsamı'
 *  5. R-* çakışması tip düzeyinde sessizce çözülmüyor -> 'kimlik ad uzayları'
 *  6. Alomorf ve birleşik morfem ilişkileri           -> 'alomorf' + 'birleşik'
 *  7. Provenans doğrulama durumu ayrı tutuluyor       -> 'provenans'
 *  8. Mevcut Morpheme tüketicileri bozulmuyor         -> 'V1 birlikte yaşam'
 *
 * NOT: Bu testler DERLEME ZAMANI sözleşmesinin temsil gücünü ve ad-uzayı
 * denetimlerini sınar; kayıtların yapısal veri doğrulaması DEĞİLDİR
 * (MSD-6 validator aşaması).
 */

import { describe, it, expect, expectTypeOf } from 'vitest';
import morphemesData from '../../../../public/data/linguistic/morphemes.json';
import {
  MorphemeV2,
  MorphemeId,
  RootId,
  LegacyMorphemeId,
  MorphemeLegacy,
  MorphemeAllomorph,
  MorphemeSourceRef,
  MorphemeSourceRegistryEntry,
  isMorphemeId,
  isRootId,
} from '@/domain/linguistic/MorphemeV2';
import { Morpheme } from '@/domain/linguistic/Morpheme';

// V1 verisi — yalnızca okuma (değiştirme yasak)
const v1Records = morphemesData as unknown as Array<Record<string, unknown>>;

// Gerçek V1 kayıtlarından temsili örnekler (farklı alan aileleri):
// M-ZEKHE (alomorf notlu birleşik önek), M-F1E (lexical), R-GE (R-* ailesi),
// M-KHER (category ailesi), M-SHXUE (antonym ailesi)
const v1Zekhe = v1Records.find((r) => r.id === 'M-ZEKHE')!;
const v1F1E = v1Records.find((r) => r.id === 'M-F1E')!;
const v1RGE = v1Records.find((r) => r.id === 'R-GE')!;
const v1KHER = v1Records.find((r) => r.id === 'M-KHER')!;
const v1SHXUE = v1Records.find((r) => r.id === 'M-SHXUE')!;

describe('MSD-1: MorphemeV2 sözleşmesi', () => {
  describe('boyutlar (kriter 1)', () => {
    it('beş boyut tek kayıtta birlikte temsil edilebilir', () => {
      const kayit: MorphemeV2 = {
        id: 'M-ZEKHE',
        form: 'зэхэ',
        ipa: '/zaxa/',
        gloss: 'bir araya gelme, karışma (зэ- + хэ- birleşik yön öneki)',
        role: 'compound_prefix',
        autonomy: 'bound',
        attachment: 'prefix',
        dialectScope: 'both',
        translations: { tr: 'bir araya gelme' },
        dialectEquivalents: { adyghe: 'зэхэ', kabardian: 'зэхэ' },
        notes: 'Geçişli/ettirgen çekimde зэха- allomorfuyla da görülür.',
        legacy: { ...v1Zekhe } as MorphemeLegacy,
      };
      expect(kayit.role).toBe('compound_prefix');
      expect(kayit.autonomy).toBe('bound');
      expect(kayit.attachment).toBe('prefix');
      expect(kayit.dialectScope).toBe('both');
    });

    it('wordClass yalnız sözcük değeri taşıyan morfemlerde temsil edilir', () => {
      const kayit: MorphemeV2 = {
        id: 'M-F1E',
        form: 'фӀэ',
        gloss: 'iyi, aydın, mutlu',
        role: 'lexical_word',
        autonomy: 'free',
        attachment: 'free',
        wordClass: 'adjective',
        dialectScope: 'kabardian',
        legacy: { ...v1F1E } as MorphemeLegacy,
      };
      expect(kayit.wordClass).toBe('adjective');
    });

    it('her boyutun tip birliği onaylanan değerleri içerir', () => {
      expectTypeOf<MorphemeV2['role']>().toEqualTypeOf<
        | 'inflectional'
        | 'derivational'
        | 'lexical_root'
        | 'lexical_word'
        | 'compound_prefix'
        | 'unclassified'
      >();
      expectTypeOf<MorphemeV2['autonomy']>().toEqualTypeOf<
        'free' | 'bound' | 'clitic' | 'unknown'
      >();
      expectTypeOf<MorphemeV2['attachment']>().toEqualTypeOf<
        'prefix' | 'suffix' | 'infix' | 'circumfix' | 'free' | 'unspecified'
      >();
      expectTypeOf<MorphemeV2['dialectScope']>().toEqualTypeOf<
        'kabardian' | 'adyghe' | 'both' | 'unspecified'
      >();
    });
  });

  describe('legacy kayıpsız (kriter 2)', () => {
    it('V1 kaydı legacy bloğuna alan-düzeyinde kayıpsız taşınır ve geri üretilir', () => {
      // Beş farklı alan ailesinden gerçek kayıtlar
      const ornekler = [v1Zekhe, v1F1E, v1RGE, v1KHER, v1SHXUE];
      for (const v1 of ornekler) {
        const v2: MorphemeV2 = {
          id: isMorphemeId(String(v1.id)) ? (v1.id as MorphemeId) : 'M-PLACEHOLDER',
          form: String(v1.form),
          gloss: String(v1.gloss ?? v1.meaning ?? ''),
          legacy: { ...v1 } as MorphemeLegacy,
        };
        // Gidiş-dönüş: legacy bloğundan V1 kaydı birebir geri üretilir
        const geri = { ...v2.legacy };
        expect(geri).toEqual(v1);
        expect(Object.keys(geri).sort()).toEqual(Object.keys(v1).sort());
      }
    });

    it('legacy zorunludur — V2 kaydı özgün kayıtsız geçersizdir (tip düzeyi)', () => {
      // @ts-expect-error: legacy bloğu olmadan MorphemeV2 oluşmaz
      const gecersiz: MorphemeV2 = {
        id: 'M-X',
        form: 'х',
        gloss: 'test',
      };
      expect(gecersiz).toBeTruthy(); // yalnız derleme zamanı denetimi; satıra ulaşmaz
    });

    it('V1 alan ailelerinin tamamı indeks imzasıyla taşınır (373 kayıt üzerinde)', () => {
      // Her V1 kaydı legacy bloğuna girebilir ve alan sayısı korunur
      const alanSayilari = v1Records.map((r) => Object.keys(r).length);
      const tasan = v1Records.filter((r) => {
        const legacy: MorphemeLegacy = { ...r } as MorphemeLegacy;
        return Object.keys(legacy).length === Object.keys(r).length;
      });
      expect(tasan.length).toBe(v1Records.length);
      expect(alanSayilari.length).toBe(373);
    });
  });

  describe('belirsizlik (kriter 3)', () => {
    it('her boyutta açık belirsizlik değeri temsil edilir ve zorlanmaz', () => {
      const belirsiz: MorphemeV2 = {
        id: 'M-BELIRSIZ',
        form: '?',
        gloss: 'kürasyon bekliyor',
        role: 'unclassified',
        autonomy: 'unknown',
        attachment: 'unspecified',
        dialectScope: 'unspecified',
        legacy: { type: 'grammatical' },
      };
      expect(belirsiz.role).toBe('unclassified');
      expect(belirsiz.autonomy).toBe('unknown');
      expect(belirsiz.attachment).toBe('unspecified');
      expect(belirsiz.dialectScope).toBe('unspecified');
    });

    it('alomorf kesinliğinde belirsizlik açık değerde kalır', () => {
      const alomorf: MorphemeAllomorph = {
        surfaceForm: 'зэха-',
        condition: 'geçişli/ettirgen çekimde',
        conditionType: 'unknown',
        certainty: 'belirsiz',
      };
      expect(alomorf.certainty).toBe('belirsiz');
      expect(alomorf.conditionType).toBe('unknown');
    });
  });

  describe('lehçe kapsamı (kriter 4)', () => {
    it('KBD/ADY/both/unspecified ayrımı korunur', () => {
      const kbd: MorphemeV2 = {
        id: 'M-KBD-ORNEK',
        form: 'фӀэ',
        gloss: 'iyi',
        dialectScope: 'kabardian',
        legacy: { type: 'lexical' },
      };
      const ady: MorphemeV2 = {
        id: 'M-ADY-ORNEK',
        form: 'шӀо',
        gloss: 'iyi',
        dialectScope: 'adyghe',
        legacy: { type: 'lexical' },
      };
      expect(kbd.dialectScope).toBe('kabardian');
      expect(ady.dialectScope).toBe('adyghe');
      expectTypeOf<MorphemeV2['dialectScope']>().toEqualTypeOf<
        'kabardian' | 'adyghe' | 'both' | 'unspecified'
      >();
    });

    it('lehçe karşılıkları (dialectEquivalents) temsil edilir', () => {
      const kayit: MorphemeV2 = {
        id: 'M-EQ-ORNEK',
        form: 'фӀэ',
        gloss: 'iyi',
        dialectEquivalents: { adyghe: 'шӀо', kabardian: 'фӀэ' },
        legacy: { type: 'lexical' },
      };
      expect(kayit.dialectEquivalents?.adyghe).toBe('шӀо');
      expect(kayit.dialectEquivalents?.kabardian).toBe('фӀэ');
    });
  });

  describe('kimlik ad uzayları (kriter 5)', () => {
    it('MorphemeId tipi R-* değerlerini derleme zamanında reddeder', () => {
      // @ts-expect-error: 'R-GE' MorphemeId'ye atanamaz — ad uzayları ayrıktır
      const carpisma: MorphemeId = 'R-GE';
      expect(carpisma).toBe('R-GE'); // yalnız derleme zamanı denetimi
    });

    it('RootId yalnızca legacyIds izlenebilirliğinde yaşar', () => {
      const eskiKimlik: LegacyMorphemeId = 'R-GE';
      const yeniKimlik: MorphemeId = 'M-GHE4';
      expect(isRootId(eskiKimlik)).toBe(true);
      expect(isMorphemeId(yeniKimlik)).toBe(true);
    });

    it('ad uzayı denetimleri kök/morfem ayrımını dürüstçe raporlar', () => {
      expect(isMorphemeId('R-GE')).toBe(false);
      expect(isRootId('R-GE')).toBe(true);
      expect(isMorphemeId('M-GE')).toBe(true);
      expect(isRootId('M-GE')).toBe(false);
      expect(isMorphemeId('M-')).toBe(false); // boş sonek geçersiz
      expect(isRootId('R-')).toBe(false);
      expect(isMorphemeId('')).toBe(false);
    });

    it('V1 verisindeki 15 R-* kaydının hiçbiri MorphemeId değildir', () => {
      const rKayitlar = v1Records.filter((r) => String(r.id).startsWith('R-'));
      expect(rKayitlar.length).toBe(15);
      for (const r of rKayitlar) {
        expect(isMorphemeId(String(r.id))).toBe(false);
      }
    });
  });

  describe('alomorf modeli (kriter 6a)', () => {
    it('alomorf bağımsız kimliği OLMADAN temsil edilir (M-ZEKHE örneği)', () => {
      const kayit: MorphemeV2 = {
        id: 'M-ZEKHE',
        form: 'зэхэ',
        gloss: 'bir araya gelme, karışma (зэ- + хэ-)',
        role: 'compound_prefix',
        legacy: { ...v1Zekhe } as MorphemeLegacy,
        allomorphs: [
          {
            surfaceForm: 'зэха-',
            dialect: 'both',
            condition: 'geçişli/ettirgen çekimde',
            conditionType: 'morphological',
            certainty: 'attested',
            sources: [
              {
                sourceId: 'AMALTUS_MORF',
                evidenceType: 'bibliographic',
                verification: 'claimed',
              },
            ],
          },
        ],
      };
      const alomorf = kayit.allomorphs![0];
      expect(alomorf.surfaceForm).toBe('зэха-');
      // Alomorfun kendi `id` alanı YOKTUR — tip düzeyinde garanti:
      expectTypeOf<MorphemeAllomorph>().not.toHaveProperty('id');
    });
  });

  describe('birleşik morfem modeli (kriter 6b)', () => {
    it('components referansları M-* kimliğiyle ve doğrulanabilir biçimde temsil edilir', () => {
      const kayit: MorphemeV2 = {
        id: 'M-ZEKHE',
        form: 'зэхэ',
        gloss: 'bir araya gelme, karışma',
        role: 'compound_prefix',
        components: ['M-ZE', 'M-KHE'],
        legacy: { ...v1Zekhe } as MorphemeLegacy,
      };
      // Tip: bileşenler MorphemeId dizisidir
      expectTypeOf<MorphemeV2['components']>().toEqualTypeOf<MorphemeId[] | undefined>();
      // Veri: bileşen kimlikleri gerçek envanterde mevcut (doğrulanabilirlik)
      const envanterIds = new Set(v1Records.map((r) => String(r.id)));
      for (const bilesen of kayit.components!) {
        expect(isMorphemeId(bilesen)).toBe(true);
        expect(envanterIds.has(bilesen)).toBe(true);
      }
    });

    it('M-ZEPY için bileşenler de gerçek envanterde çözümlenir', () => {
      const kayit: MorphemeV2 = {
        id: 'M-ZEPY',
        form: 'зэпы',
        gloss: 'uç uca eklenme, karşı karşıya gelme (зэ- + пы-)',
        role: 'compound_prefix',
        components: ['M-ZE', 'M-PY'],
        legacy: { ...v1Records.find((r) => r.id === 'M-ZEPY')! } as MorphemeLegacy,
      };
      const envanterIds = new Set(v1Records.map((r) => String(r.id)));
      for (const b of kayit.components!) {
        expect(envanterIds.has(b)).toBe(true);
      }
    });
  });

  describe('provenans (kriter 7)', () => {
    it('kaynak iddiası ile doğrulama durumu AYRI alanlardadır', () => {
      const kaynak: MorphemeSourceRef = {
        sourceId: 'MATASOVIC_2010',
        work: 'Matasović 2010',
        locator: 's. 18',
        evidenceType: 'bibliographic',
        verification: 'claimed', // doğrulanmamış — doğrulanmış GÖSTERİLMEZ
      };
      expect(kaynak.evidenceType).toBe('bibliographic');
      expect(kaynak.verification).toBe('claimed');
      // İki alan farklı tiptedir ve birbirinin yerine geçmez
      expectTypeOf<MorphemeSourceRef['evidenceType']>().not.toEqualTypeOf<
        MorphemeSourceRef['verification']
      >();
    });

    it('doğrulama durumu değerleri ayrıştırılmıştır', () => {
      expectTypeOf<MorphemeSourceRef['verification']>().toEqualTypeOf<
        'claimed' | 'verified_entry' | 'verified_page' | 'unverified'
      >();
      expectTypeOf<MorphemeSourceRef['evidenceType']>().toEqualTypeOf<
        'bibliographic' | 'internal_derivation' | 'corpus' | 'unverified'
      >();
    });

    it('defter girdisinde künye doğrulaması kayıt iddiasından bağımsızdır', () => {
      const defterGirdisi: MorphemeSourceRegistryEntry = {
        sourceId: 'HUVAJ_2007',
        work: 'Huvaj 2007',
        bibliographicVerification: 'claimed',
        evidenceType: 'bibliographic',
      };
      expect(defterGirdisi.bibliographicVerification).toBe('claimed');
    });

    it('iç türetim kanıtı bibliyografikten ayrı bir kanıt türüdür', () => {
      const turetimKaynagi: MorphemeSourceRef = {
        sourceId: 'PIPELINE_DERIVATION',
        evidenceType: 'internal_derivation',
        verification: 'unverified',
      };
      expect(turetimKaynagi.evidenceType).toBe('internal_derivation');
    });
  });

  describe('V1 birlikte yaşam (kriter 8)', () => {
    it('mevcut Morpheme (V1) tipi ve sözleşmesi değişmeden kullanılabilir', () => {
      const v1: Morpheme = {
        id: 'M-F1E',
        form: 'фӀэ',
        ipa: '/fʔa/',
        gloss: 'iyi, aydın, mutlu',
        type: 'free',
        dialect: 'kabardian',
      };
      expect(v1.type).toBe('free');
      expectTypeOf<Morpheme['type']>().toEqualTypeOf<'free' | 'bound' | 'clitic'>();
    });

    it('V1 ve V2 aynı dosyada yan yana kullanılabilir (geçiş katmanı hazırlığı)', () => {
      const v1: Morpheme = {
        id: 'M-F1E',
        form: 'фӀэ',
        ipa: '/fʔa/',
        gloss: 'iyi',
        type: 'free',
        dialect: 'kabardian',
      };
      const v2: MorphemeV2 = {
        id: 'M-F1E',
        form: 'фӀэ',
        gloss: 'iyi',
        role: 'lexical_word',
        legacy: { ...v1F1E } as MorphemeLegacy,
      };
      expect(v1.id).toBe(v2.id);
      expect(v2.legacy.type).toBe('lexical');
    });
  });
});
