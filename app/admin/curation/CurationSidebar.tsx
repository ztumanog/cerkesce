'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge, Button, Flex, Separator, Text } from '@radix-ui/themes';
import {
  BookOpenCheck,
  ClipboardList,
  Database,
  FileEdit,
  FileSpreadsheet,
  GitBranch,
  HeartPulse,
  Languages,
  Layers,
  Lightbulb,
  Map,
  Network,
  Scale,
  Settings,
  ShieldCheck,
  Table,
  Tag,
  type LucideIcon,
} from 'lucide-react';

type MenuItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type MenuGroup = {
  label: string;
  items: MenuItem[];
};

const groups: MenuGroup[] = [
  {
    label: 'Merkez',
    items: [
      { href: '/admin/yonetim', label: 'Yönetim Merkezi', icon: Settings },
    ],
  },
  {
    label: 'Sözlük verisi',
    items: [
      { href: '/admin/curation/roots', label: 'Kökler', icon: GitBranch },
      { href: '/admin/curation/family', label: 'Aileler', icon: Layers },
      { href: '/admin/curation/concepts', label: 'Kavramlar', icon: Network },
      { href: '/admin/curation/lexemes', label: 'Tüm kelimeler', icon: Database },
    ],
  },
  {
    label: 'Kürasyon',
    items: [
      { href: '/admin/curation/single', label: 'Tekil düzenleme', icon: FileEdit },
      { href: '/admin/curation/new', label: 'Yeni kelime', icon: BookOpenCheck },
      { href: '/admin/curation/bulk', label: 'Toplu işlem', icon: Layers },
      { href: '/admin/curation/csv', label: 'CSV aktarımı', icon: FileSpreadsheet },
    ],
  },
  {
    label: 'İş akışı',
    items: [
      { href: '/admin/moderasyon', label: 'Kelime önerileri', icon: BookOpenCheck },
      { href: '/admin/yonetim/executive', label: 'Günlük özet', icon: ClipboardList },
      { href: '/admin/yonetim/governance', label: 'Kararlar ve işler', icon: Scale },
      { href: '/admin/yonetim/intelligence', label: 'Öneri değerlendirme', icon: Lightbulb },
      { href: '/admin/yonetim/operations', label: 'Sistem sağlığı', icon: HeartPulse },
    ],
  },
  {
    label: 'Veri denetimleri',
    items: [
      { href: '/admin/yonetim/veri-sagligi', label: 'Veri sağlığı', icon: ShieldCheck },
      { href: '/admin/yonetim/kok-denetimi', label: 'Kök denetimi', icon: GitBranch },
      { href: '/admin/yonetim/kavram-denetimi', label: 'Kavram denetimi', icon: Network },
      { href: '/admin/yonetim/ceviri-denetimi', label: 'Çeviri denetimi', icon: Languages },
      { href: '/admin/yonetim/pos-denetimi', label: 'Sözcük türü denetimi', icon: Tag },
      { href: '/admin/yonetim/lehce-denetimi', label: 'Lehçe denetimi', icon: Map },
      { href: '/admin/yonetim/cefr-envanteri', label: 'CEFR envanteri', icon: Table },
    ],
  },
];

export default function CurationSidebar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Yönetim gezinmesi">
      <Flex direction="column" gap="4" p="3">
        {groups.map((group, index) => (
          <section key={group.label} aria-label={group.label}>
            <Text as="p" size="1" weight="bold" color="gray" className="px-3 uppercase tracking-wider">
              {group.label}
            </Text>
            <Flex direction="column" gap="1" mt="2">
              {group.items.map(({ href, label, icon: Icon }) => {
                const active = pathname === href
                  || (href !== '/admin/yonetim' && pathname.startsWith(`${href}/`));

                return (
                  <Button
                    key={href}
                    asChild
                    size="2"
                    variant={active ? 'soft' : 'ghost'}
                    color={active ? 'indigo' : 'gray'}
                    style={{ width: '100%', justifyContent: 'flex-start' }}
                  >
                    <Link href={href} aria-current={active ? 'page' : undefined}>
                      <Flex align="center" gap="3" style={{ width: '100%' }}>
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                          style={{ color: active ? 'var(--accent-9)' : 'var(--gray-9)' }}
                        />
                        <Text size="2" weight={active ? 'bold' : 'medium'}>{label}</Text>
                        {active && <Badge color="indigo" variant="soft" size="1">Açık</Badge>}
                      </Flex>
                    </Link>
                  </Button>
                );
              })}
            </Flex>
            {index < groups.length - 1 && <Separator size="4" mt="4" />}
          </section>
        ))}
      </Flex>
    </nav>
  );
}
