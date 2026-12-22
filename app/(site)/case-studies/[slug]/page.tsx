import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyDetailClient from '@/components/case-studies/CaseStudyDetailClient';
import RelatedInternalLinks from '@/components/common/RelatedInternalLinks';
import { CASE_STUDIES, SERVICES, SOLUTIONS } from '@/data/staticContent';
import { getAbsoluteImageUrl } from '@/utils/imageUrl';

export const dynamic = 'force-dynamic';

async function getCaseStudy(slug: string) {
    return CASE_STUDIES.find((s: any) => s.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const study = await getCaseStudy(slug);
    if (!study) return { title: 'Case Study Not Found' };

    return {
        title: `${study.title} | Case Study`,
        description: study.description,
        keywords: study.techStack || [],
        openGraph: {
            title: `${study.title} | ProHostix Case Study`,
            description: study.description,
            images: study.image ? [getAbsoluteImageUrl(study.image)] : [],
            type: 'article',
        },
        alternates: {
            canonical: `/case-studies/${slug}`,
            languages: {
                'x-default': `/case-studies/${slug}`,
                'en': `/case-studies/${slug}`,
            }
        }
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = await getCaseStudy(slug);

    if (!study) {
        return notFound();
    }

    const relatedCaseStudyItems = CASE_STUDIES.filter((c: any) => c.slug !== slug)
        .slice(0, 3)
        .map((c: any) => ({
            title: c.title,
            description: c.description,
            href: `/case-studies/${c.slug}`,
            badge: c.industry,
        }));

    const relatedSolutionItems = SOLUTIONS.slice(0, 3).map((s: any) => ({
        title: s.title,
        description: s.description,
        href: `/solutions/${s.slug}`,
    }));

    const relatedServiceItems = SERVICES.slice(0, 3).map((s: any) => ({
        title: s.title,
        description: s.description,
        href: `/services/${s.slug}`,
    }));

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": study.title,
        "description": study.description,
        "image": study.image ? getAbsoluteImageUrl(study.image) : "https://www.prohostix.com/project_dashboard_preview_1770603074238.jpg",
        "author": {
            "@type": "Organization",
            "name": "ProHostix"
        },
        "publisher": {
            "@type": "Organization",
            "name": "ProHostix",
            "logo": {
                "@type": "ImageObject",
                "url": "https://www.prohostix.com/logo.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://www.prohostix.com/case-studies/${study.slug}`
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <CaseStudyDetailClient study={study} />
            <RelatedInternalLinks
                heading="More Case Studies & Related Capabilities"
                subheading="Explore other enterprise builds and the core services behind them."
                groups={[
                    {
                        title: 'More Case Studies',
                        viewAllHref: '/case-studies',
                        viewAllLabel: 'All Work',
                        items: relatedCaseStudyItems,
                    },
                    {
                        title: 'Related Solutions',
                        viewAllHref: '/solutions',
                        viewAllLabel: 'All Solutions',
                        items: relatedSolutionItems,
                    },
                    {
                        title: 'Engineering Services',
                        viewAllHref: '/services',
                        viewAllLabel: 'All Services',
                        items: relatedServiceItems,
                    },
                ]}
            />
        </>
    );
}
