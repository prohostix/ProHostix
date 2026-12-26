import React from 'react';
import HomeClient from './HomeClient';
import { Metadata } from 'next';
export const dynamic = 'force-dynamic';

import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
    const seo = await getSeoMetadata('home');

    if (seo) {
        return {
            title: { absolute: seo.title },
            description: seo.description,
            keywords: seo.keywords,
            openGraph: {
                type: 'website',
                title: seo.title,
                description: seo.description,
                url: 'https://www.prohostix.com',
                siteName: 'ProHostix',
                ...(seo.ogImage && { images: [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.title }] })
            },
            twitter: {
                card: 'summary_large_image',
                title: seo.title,
                description: seo.description,
                ...(seo.ogImage && { images: [seo.ogImage] }),
            },
            alternates: {
                canonical: seo.canonicalUrl || 'https://www.prohostix.com',
                languages: {
                    'x-default': seo.canonicalUrl || 'https://www.prohostix.com',
                    'en': seo.canonicalUrl || 'https://www.prohostix.com',
                }
            },
            robots: {
                index: seo.robots?.includes('noindex') ? false : true,
                follow: seo.robots?.includes('nofollow') ? false : true,
            }
        };
    }

    return {
        title: { absolute: 'ProHostix | SaaS, Software Development & IT Consulting' },
        description: 'ProHostix is a SaaS, software development, and IT consulting company building scalable SaaS platforms, ERP & CRM systems, web & mobile apps, and cloud architectures.',
        keywords: [
            'SaaS company',
            'SaaS development',
            'software development company',
            'IT consulting',
            'IT consulting services',
            'custom software development',
            'IT company',
            'ERP development company',
            'web application development',
            'mobile app development',
            'enterprise software company',
            'cloud architecture',
            'top IT company in India',
            'enterprise software development India'
        ],
        openGraph: {
            type: 'website',
            title: 'ProHostix | SaaS, Software Development & IT Consulting',
            description: 'SaaS platforms, custom software development, and IT consulting for growing businesses worldwide.',
            url: 'https://www.prohostix.com',
            siteName: 'ProHostix',
            images: [{ url: '/hero-ai.jpg', width: 1200, height: 630, alt: 'ProHostix - SaaS, Software Development & IT Consulting' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'ProHostix | SaaS, Software Development & IT Consulting',
            description: 'SaaS platforms, custom software development, and IT consulting for growing businesses worldwide.',
            images: ['/hero-ai.jpg'],
        },
        alternates: { 
            canonical: 'https://www.prohostix.com',
            languages: {
                'x-default': 'https://www.prohostix.com',
                'en': 'https://www.prohostix.com',
            }
        },
    };
}

/**
 * HomePage (Server Component)
 * Pre-fetches critical data on the server for instant loading and SEO.
 */
export default async function HomePage() {
    let latestBlogs = [];

    if (process.env.MONGO_URI) try {
        // Fetch only published blogs, limit to 3 for the home page insights section
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";
        const res = await fetch(`${apiUrl}/blogs`, { next: { revalidate: 3600 } });

        if (res.ok) {
            const allBlogs = await res.json();
            if (Array.isArray(allBlogs)) {
                latestBlogs = allBlogs
                    .filter((b: any) => b.published)
                    .slice(0, 3);
            }
        }
    } catch {
        latestBlogs = [];
    }

    return (
        <HomeClient latestBlogs={latestBlogs} />
    );
};
