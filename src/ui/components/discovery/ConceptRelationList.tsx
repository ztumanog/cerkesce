import React from 'react';
import Link from 'next/link';
import { DiscoveryRelationType } from '@/domain/discovery/types/DiscoveryRelationType';
import { RelationBadge } from './RelationBadge';

export interface RelatedConceptItem {
  targetId: string;
  targetConcept: string;
  relationType: DiscoveryRelationType;
  score?: number;
}

export interface SemanticRelatedItem {
  conceptId: string;
  type: string;
  via?: string;
}

interface ConceptRelationListProps {
  items: RelatedConceptItem[];
  semanticRelations?: SemanticRelatedItem[];
  title?: string;
}

function semanticLabel(type: string): string {
  switch (type) {
    case 'same_concept_group':
      return 'Aynı Kavram Grubu';
    case 'dialect_variant':
      return 'Lehçe Varyantı';
    default:
      return type;
  }
}

function semanticBadgeClass(type: string): string {
  switch (type) {
    case 'same_concept_group':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'dialect_variant':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
}

export const ConceptRelationList: React.FC<ConceptRelationListProps> = ({
  items,
  semanticRelations,
  title = 'İlişkili Kavramlar ve Anlamsal Ağ',
}) => {
  const hasItems = items && items.length > 0;
  const hasSemantic = semanticRelations && semanticRelations.length > 0;

  if (!hasItems && !hasSemantic) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 my-4 space-y-4">
      {hasItems && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">{title}</h3>
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={`${item.targetId}-${idx}`}
                className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0"
              >
                <Link
                  href={`/kavram/${encodeURIComponent(item.targetConcept)}`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  {item.targetConcept}
                </Link>
                <div className="flex items-center space-x-2">
                  <RelationBadge type={item.relationType} showDescription />
                  {item.score !== undefined && (
                    <span className="text-xs text-gray-400 font-mono">
                      %{Math.round(item.score * 100)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasSemantic && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Anlamsal İlişkiler
          </h3>
          <div className="space-y-2">
            {semanticRelations!.map((item, idx) => (
              <div
                key={`${item.type}-${item.conceptId}-${idx}`}
                className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0"
              >
                <Link
                  href={`/kavram/${encodeURIComponent(item.conceptId)}`}
                  className="text-sm font-medium text-emerald-600 hover:text-emerald-800"
                >
                  {item.conceptId}
                </Link>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded border ${semanticBadgeClass(
                      item.type
                    )}`}
                  >
                    {semanticLabel(item.type)}
                  </span>
                  {item.via && (
                    <span className="text-xs text-gray-400 font-mono truncate max-w-[120px]" title={item.via}>
                      {item.via}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};