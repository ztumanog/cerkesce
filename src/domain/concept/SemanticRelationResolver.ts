/**
 * File: src/domain/concept/SemanticRelationResolver.ts
 * Layer: Domain (pure) — no IO, no React, no framework imports.
 *
 * Resolves semantic relations for a concept from APPROVED
 * semantic_relations.json only. Morphological proximity
 * (same_root / same_word_family) is deliberately NOT treated
 * as semantic relatedness (TASK-GOV-GRAPH-001 governance).
 *
 * Expected input schema (verified on branch
 * feature/level-2-semantic-graph-wiring):
 *   semantic_relations.json: { id, source, target, type, confidence }
 *   types: antonym | related | semantic_field | derivational |
 *          metaphorical | compound
 *   concept_mapping.json : Record<alias, canonical>
 */

export const SEMANTIC_RELATION_TYPES = [
  'antonym',
  'related',
  'semantic_field',
  'derivational',
  'metaphorical',
  'compound',
] as const;

export type SemanticRelationType = (typeof SEMANTIC_RELATION_TYPES)[number];

export interface SemanticRelationRecord {
  id: string;
  source: string;
  target: string;
  type: SemanticRelationType;
  confidence?: number;
}

export interface RelatedConceptDto {
  conceptId: string;
  type: SemanticRelationType;
  confidence: number;
  direction: 'outgoing' | 'incoming';
  relationId: string;
}

export interface ResolveInput {
  conceptId: string;
  relations: readonly SemanticRelationRecord[];
  /** alias -> canonical; optional normalization layer */
  aliasMap?: Readonly<Record<string, string>>;
}

export class SemanticRelationResolverError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SemanticRelationResolverError';
  }
}

/** Normalize a raw concept id via the alias map (idempotent). */
export function canonicalizeConceptId(
  rawId: string,
  aliasMap: Readonly<Record<string, string>> = {},
): string {
  const once = aliasMap[rawId] ?? rawId;
  // Guard against alias cycles (a -> b -> a).
  return aliasMap[once] === rawId ? once : aliasMap[once] ?? once;
}

function isValidType(t: string): t is SemanticRelationType {
  return (SEMANTIC_RELATION_TYPES as readonly string[]).includes(t);
}

/**
 * Pure resolver: returns deduplicated, validated, outgoing+incoming
 * semantic relations for a concept. Throws on malformed records so
 * bad data surfaces at build/test time instead of silently rendering.
 */
export function resolveSemanticRelations(input: ResolveInput): RelatedConceptDto[] {
  const { conceptId, relations, aliasMap = {} } = input;
  if (!conceptId) {
    throw new SemanticRelationResolverError('conceptId is required');
  }

  const canonicalSelf = canonicalizeConceptId(conceptId, aliasMap);
  const seen = new Set<string>();
  const out: RelatedConceptDto[] = [];

  for (const rel of relations) {
    if (!rel || typeof rel.id !== 'string' || rel.id.length === 0) {
      throw new SemanticRelationResolverError('relation record missing id');
    }
    if (!isValidType(rel.type)) {
      throw new SemanticRelationResolverError(
        `relation ${rel.id}: unknown type "${String(rel.type)}"`,
      );
    }

    const source = canonicalizeConceptId(rel.source, aliasMap);
    const target = canonicalizeConceptId(rel.target, aliasMap);

    // Governance: no self-links, no invalid endpoints.
    if (!source || !target) {
      throw new SemanticRelationResolverError(`relation ${rel.id}: empty endpoint`);
    }
    if (source === target) {
      throw new SemanticRelationResolverError(`relation ${rel.id}: self-link forbidden`);
    }

    const confidence =
      typeof rel.confidence === 'number' && rel.confidence >= 0 && rel.confidence <= 1
        ? rel.confidence
        : 1;

    let direction: RelatedConceptDto['direction'] | null = null;
    let otherId = '';
    if (source === canonicalSelf) {
      direction = 'outgoing';
      otherId = target;
    } else if (target === canonicalSelf) {
      direction = 'incoming';
      otherId = source;
    } else {
      continue; // not related to this concept
    }

    const dedupeKey = `${rel.type}::${otherId}`;
    if (seen.has(dedupeKey)) continue; // duplicate forbidden
    seen.add(dedupeKey);

    out.push({
      conceptId: otherId,
      type: rel.type,
      confidence,
      direction,
      relationId: rel.id,
    });
  }

  return out;
}