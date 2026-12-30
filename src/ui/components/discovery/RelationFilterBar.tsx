import React from 'react';
import { DiscoveryRelationType } from '@/domain/discovery/types/DiscoveryRelationType';
import { getRelationMeta } from './relationMapper';

interface RelationFilterBarProps {
  selectedTypes: DiscoveryRelationType[];
  onChange: (types: DiscoveryRelationType[]) => void;
}

/**
 * TASK-TAXO-UI-002 P1 (Meta tasarım: KavramKasifi): biçim ve anlam ilişkileri
 * görsel olarak ayrılır — Mavi: Biçim (kök · lehçe · türetme), Yeşil: Anlam
 * (semantik). Discovery ilişkileri kanıtlı V2 is_a ile karışmaz (mor panel
 * ayrıdır).
 */
const MEANING_TYPES: DiscoveryRelationType[] = [
  DiscoveryRelationType.RELATED,
  DiscoveryRelationType.SYNONYM,
  DiscoveryRelationType.ANTONYM,
  DiscoveryRelationType.PARENT,
  DiscoveryRelationType.CHILD,
  DiscoveryRelationType.STATE_OF,
  DiscoveryRelationType.CATEGORY_OF,
  DiscoveryRelationType.LOCATION_OF,
  DiscoveryRelationType.DRINK_OF,
];

const FORM_TYPES: DiscoveryRelationType[] = [
  DiscoveryRelationType.ROOT,
  DiscoveryRelationType.DIALECT_VARIANT,
  DiscoveryRelationType.DERIVED,
  DiscoveryRelationType.HOMONYM,
  DiscoveryRelationType.COMPOUND,
];

export const RelationFilterBar: React.FC<RelationFilterBarProps> = ({
  selectedTypes,
  onChange,
}) => {
  const toggleType = (type: DiscoveryRelationType) => {
    if (selectedTypes.includes(type)) {
      onChange(selectedTypes.filter((t) => t !== type));
    } else {
      onChange([...selectedTypes, type]);
    }
  };

  const renderGroup = (label: string, labelColor: string, types: DiscoveryRelationType[]) => (
    <div className="flex flex-wrap gap-2 items-center">
      <span className={`text-xs font-bold self-center mr-1 ${labelColor}`}>{label}:</span>
      {types.map((type) => {
        const meta = getRelationMeta(type);
        const isSelected = selectedTypes.includes(type);
        return (
          <button
            key={String(type)}
            type="button"
            aria-pressed={isSelected}
            onClick={() => toggleType(type)}
            title={meta.description}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
              isSelected ? 'border-solid font-bold shadow-sm' : 'border-dashed opacity-75'
            }`}
            style={{
              color: isSelected ? meta.color : '#334155',
              backgroundColor: isSelected ? meta.bgColor : '#f8fafc',
              borderColor: isSelected ? meta.borderColor : '#64748b',
            }}
          >
            <span aria-hidden="true">{isSelected ? `✓ ${meta.symbol}` : meta.symbol}</span>
            <span>{meta.label}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-2 p-3 bg-[var(--ds-surface-muted)] rounded-md border border-[var(--ds-border)]">
      {renderGroup('≈ Anlam', 'text-teal-800 dark:text-teal-300', MEANING_TYPES)}
      {renderGroup('◆ Biçim', 'text-sky-800 dark:text-sky-300', FORM_TYPES)}
    </div>
  );
};