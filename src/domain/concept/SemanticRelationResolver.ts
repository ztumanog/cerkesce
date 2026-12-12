/**
 * SemanticRelationResolver — saf (IO'suz) Level 2 semantik ilişki çözümleyici.
 *
 * Governance kuralları:
 * - concept_mapping.json yalnizca KANONIK KIMLIK cozumleme icin kullanilir (alias != semantic relation).
 * - semantic_relations.json kayitlari: { id, source, target, type, confidence }
 * - Yalnizca antonym | related | semantic_field turleri concept-concept iliskisi olarak kullanilir.
 *   (derivational | metaphorical | compound DISARIDA birakilir.)
 * - Gecersiz hedef, kendine baglanti (self-link, alias sonrasi dahi) ve mukerrer kenar reddedilir.
 */

export type ConceptRelationType = "antonym" | "related" | "semantic_field";

export interface SemanticRelationRecord {
  id: string;
  source: string;
  target: string;
  type: string;
  confidence?: number;
}

/** concept_mapping.json duz Record<alias, canonical> semasi. */
export type ConceptAliasMap = Record<string, string>;

export interface ResolvedConceptRelation {
  type: ConceptRelationType;
  conceptId: string;
}

const ALLOWED_TYPES: ReadonlySet<string> = new Set([
  "antonym",
  "related",
  "semantic_field",
]);

/** Alias zincirini (dongu korumali) kanonik kimlige cozer. */
export function resolveCanonicalConceptId(
  conceptId: string,
  aliases: ConceptAliasMap,
): string {
  let current = conceptId;
  const seen = new Set<string>([current]);
  while (Object.prototype.hasOwnProperty.call(aliases, current)) {
    const next: string = aliases[current];
    if (seen.has(next)) break; // dongu -> mevcut degeri dondur
    seen.add(next);
    current = next;
  }
  return current;
}

function isValidType(type: string): type is ConceptRelationType {
  return ALLOWED_TYPES.has(type);
}

/**
 * Ham semantic_relations.json kayitlarini filtreler/tekillestirir.
 * currentConceptId zaten kanonik kabul edilir; hedefler alias uzerinden kanoniklestirilir.
 * isValidConceptId: cagiran tarafin kavram katalog kontrolu (servis katmani saglar).
 */
export function resolveSemanticRelations(
  currentConceptId: string,
  records: SemanticRelationRecord[],
  aliases: ConceptAliasMap,
  isValidConceptId: (id: string) => boolean,
): ResolvedConceptRelation[] {
  const seen = new Set<string>();
  const out: ResolvedConceptRelation[] = [];

  for (const rec of records) {
    if (!rec || typeof rec !== "object") continue;
    if (!isValidType(rec.type)) continue;

    const source = resolveCanonicalConceptId(rec.source, aliases);
    const target = resolveCanonicalConceptId(rec.target, aliases);

    if (source !== currentConceptId) continue;      // yalniz bu kavramin kenarlari
    if (target === currentConceptId) continue;      // self-link (alias sonrasi dahi)
    if (!isValidConceptId(target)) continue;        // gecersiz hedef

    const key = `${rec.type}::${target}`;
    if (seen.has(key)) continue;                    // mukerrer kenar
    seen.add(key);

    out.push({ type: rec.type, conceptId: target });
  }

  return out;
}
