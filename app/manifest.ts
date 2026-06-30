import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Prime Code Labs',
    short_name: 'Prime Code',
    description: 'Premium wellness supplements designed with purpose.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf6ed',
    theme_color: '#faf6ed',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
