import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DSE00 exam',
    short_name: 'DSE00',
    description: 'DSE00 exam',
    start_url: '/',
    display: 'standalone',
    icons: [
      {
        src: '/leaf.svg',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
