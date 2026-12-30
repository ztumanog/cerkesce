import { DiscoveryRelationType } from '@/domain/discovery/types/DiscoveryRelationType';

export interface RelationMeta {
  label: string;
  symbol: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export const DEFAULT_RELATION_META: RelationMeta = {
  label: 'Anlamsal Bağ',
  symbol: '•',
  color: '#334155',
  bgColor: '#f3f4f6',
  borderColor: '#9ca3af',
  description: 'Anlamsal ağ ilişkisi',
};

export const RELATION_META_MAP: Partial<Record<DiscoveryRelationType, RelationMeta>> = {
  [DiscoveryRelationType.ROOT]: {
    label: 'Kök',
    symbol: '◆',
    color: '#0369a1',
    bgColor: '#e0f2fe',
    borderColor: '#0284c7',
    description: 'Kök kavram bağı',
  },
  [DiscoveryRelationType.PARENT]: {
    label: 'Üst Kavram',
    symbol: '▲',
    color: '#9a3412',
    bgColor: '#ffedd5',
    borderColor: '#c2410c',
    description: 'Daha genel kapsayıcı kategori',
  },
  [DiscoveryRelationType.CHILD]: {
    label: 'Alt Kavram',
    symbol: '▼',
    color: '#155e75',
    bgColor: '#cffafe',
    borderColor: '#0e7490',
    description: 'Daha özelleşmiş alt kategori',
  },
  [DiscoveryRelationType.RELATED]: {
    label: 'İlişkili',
    symbol: '○',
    color: '#92400e',
    bgColor: '#fef3c7',
    borderColor: '#b45309',
    description: 'Genel anlamsal ilişki bağı',
  },
  [DiscoveryRelationType.DIALECT_VARIANT]: {
    label: 'Diyalekt Varyantı',
    symbol: '⇄',
    color: '#6d28d9',
    bgColor: '#f3e8ff',
    borderColor: '#7c3aed',
    description: 'Doğu ve Batı Çerkesce diyalekt eşleşmesi',
  },
  [DiscoveryRelationType.SYNONYM]: {
    label: 'Eş Anlam',
    symbol: '≈',
    color: '#166534',
    bgColor: '#dcfce7',
    borderColor: '#15803d',
    description: 'Anlamsal olarak aynı veya yakın anlamlı',
  },
  [DiscoveryRelationType.ANTONYM]: {
    label: 'Zıt Anlam',
    symbol: '≠',
    color: '#991b1b',
    bgColor: '#fee2e2',
    borderColor: '#b91c1c',
    description: 'Karşıt anlama sahip kavram',
  },
  // --- Yeni Eklenen Tüm Enum Türleri ---
  [DiscoveryRelationType.STATE_OF]: {
    label: 'Durum / Hal',
    symbol: '◉',
    color: '#5b21b6',
    bgColor: '#f5f3ff',
    borderColor: '#6d28d9',
    description: 'Bir durumun, niteliğin veya halin bağı',
  },
  [DiscoveryRelationType.CATEGORY_OF]: {
    label: 'Kategori',
    symbol: '▦',
    color: '#065f46',
    bgColor: '#ecfdf5',
    borderColor: '#047857',
    description: 'Kategori ve sınıflandırma ilişkisi',
  },
  [DiscoveryRelationType.LOCATION_OF]: {
    label: 'Konum / Yer',
    symbol: '⌖',
    color: '#115e59',
    bgColor: '#ccfbf1',
    borderColor: '#0f766e',
    description: 'Coğrafi veya fiziksel konum ilişkisi',
  },
  [DiscoveryRelationType.DRINK_OF]: {
    label: 'İçecek / Besin',
    symbol: '◈',
    color: '#9d174d',
    bgColor: '#fce7f3',
    borderColor: '#be185d',
    description: 'İçecek ve tüketim ilişkisi bağı',
  },
  [DiscoveryRelationType.DERIVED]: {
    label: 'Türetilmiş',
    symbol: '↳',
    color: '#1d4ed8',
    bgColor: '#dbeafe',
    borderColor: '#1d4ed8',
    description: 'Morfofonetik türetim bağı',
  },
  [DiscoveryRelationType.HOMONYM]: {
    label: 'Eş Sesli',
    symbol: '≡',
    color: '#334155',
    bgColor: '#f1f5f9',
    borderColor: '#475569',
    description: 'Yazılışı aynı, anlamı farklı (Sesteş)',
  },
  [DiscoveryRelationType.COMPOUND]: {
    label: 'Bileşik Yapı',
    symbol: '⊕',
    color: '#6b21a8',
    bgColor: '#faf5ff',
    borderColor: '#7e22ce',
    description: 'Birden fazla kökten oluşan birleşik sözcük',
  },
};

export function getRelationMeta(type: DiscoveryRelationType): RelationMeta {
  return (
    RELATION_META_MAP[type] || {
      ...DEFAULT_RELATION_META,
      label: String(type),
    }
  );
}