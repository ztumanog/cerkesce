/**
 * Linguistic Dataset Layer - Barrel Export
 *
 * ADR-ROOT-001 geregi:
 * - Bu katman runtime'dan IZOLE
 * - Tum tipler buradan export edilir
 * - Runtime import YASAK
 */

// Tip modelleri
export type { Root, SemanticDomain } from './Root';
export type { Morpheme, MorphemeType, DialectMark } from './Morpheme';
export type { Lexeme } from './Lexeme';

// MorphemeV2 — sürümlü morfem veri sözleşmesi (MSD-1, MORPHEME-SCHEMA-DESIGN-001)
// Bağımsız tip katmanı: mevcut Morpheme tüketicileri V2'ye geçirilmez.
export type {
  MorphemeV2,
  MorphemeId,
  RootId,
  LegacyMorphemeId,
  MorphologicalRole,
  MorphemeAutonomy,
  MorphemeAttachment,
  MorphemeWordClass,
  MorphemeDialectScope,
  MorphemeSourceRef,
  MorphemeSourceId,
  MorphemeSourceRegistryEntry,
  SourceEvidenceType,
  SourceVerificationStatus,
  MorphemeAllomorph,
  AllomorphCertainty,
  AllomorphConditionType,
  MorphemeLegacy,
} from './MorphemeV2';
export { isMorphemeId, isRootId } from './MorphemeV2';

// Diyalekt donusturucu (veri uretimi icin)
export { DialectConverter } from './DialectConverter';
