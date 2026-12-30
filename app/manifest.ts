import type { MetadataRoute } from 'next';

type ManifestIcon = NonNullable<MetadataRoute.Manifest['icons']>[number];

const PNG_ICON_SIZES = [48, 72, 96, 144] as const;

const MASKABLE_ICON_SIZES = [
  { size: 192, file: '/icons/icon-192.png' },
  { size: 512, file: '/icons/icon-512.png' },
] as const;

function buildIcons(): ManifestIcon[] {
  const smallIcons: ManifestIcon[] = PNG_ICON_SIZES.map((size) => ({
    src: `/icons/icon-${size}x${size}.png`,
    sizes: `${size}x${size}`,
    type: 'image/png',
    purpose: 'any',
  }));

  const appIcons: ManifestIcon[] = MASKABLE_ICON_SIZES.flatMap(({ size, file }) => [
    {
      src: file,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any',
    },
    {
      src: file,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'maskable',
    },
  ]);

  return [
    ...smallIcons,
    ...appIcons,
    {
      src: '/icons/favicon.svg',
      sizes: 'any',
      type: 'image/svg+xml',
      purpose: 'any',
    },
  ];
}

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Çerkesce Sözlük',
    short_name: 'Çerkesce',
    description: 'Çerkesce - Türkçe - İngilizce - Rusça - Arapça Sözlük',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#DA251D',
    theme_color: '#DA251D',
    orientation: 'portrait',
    icons: buildIcons(),
  };
}