import type { MetadataRoute } from 'next/types';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Çerkesce Sözlük',
    short_name: 'Çerkesce',
    description: 'Çerkesce - Türkçe - İngilizce - Rusça - Arapça Sözlük',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#fbf8fb',
    theme_color: '#d97706',
    orientation: 'portrait',
    icons: [
      {
        src: '/icons/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
