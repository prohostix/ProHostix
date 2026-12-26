import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ProHostix | SaaS, Software Development & IT Consulting',
    short_name: 'ProHostix',
    description: 'ProHostix is a SaaS, software development, and IT consulting company specializing in SaaS products, ERP systems, CRM platforms, web & mobile apps, and cloud architecture.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
