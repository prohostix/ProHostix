import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SolutionDetailClient from '@/components/solutions/SolutionDetailClient';
import RelatedInternalLinks from '@/components/common/RelatedInternalLinks';
import { SOLUTIONS, SERVICES, CASE_STUDIES } from '@/data/staticContent';
import { getAbsoluteImageUrl } from '@/utils/imageUrl';
export const dynamic = 'force-dynamic';

async function getSolution(slug: string) {
    // Rely on On-demand rendering (force-dynamic) to fetch from API at runtime
    // Static fallback for build/fallback
    return SOLUTIONS.find((s: any) => s.slug === slug);
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const solution = await getSolution(slug);
    if (!solution) return { title: 'Solution Not Found' };

    return {
        title: solution.title,
        description: solution.description,
        keywords: solution.tags || [],
        openGraph: {
            images: solution.illustration ? [getAbsoluteImageUrl(solution.illustration)] : [],
            type: 'website',
        },
        alternates: {
            canonical: `/solutions/${slug}`,
            languages: {
                'x-default': `/solutions/${slug}`,
                'en': `/solutions/${slug}`,
            }
        }
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const solution = await getSolution(slug);

    if (!solution) {
        return notFound();
    }

    const relatedSolutionItems = SOLUTIONS.filter((s: any) => s.slug !== slug)
        .slice(0, 3)
        .map((s: any) => ({
            title: s.title,
            description: s.description,
            href: `/solutions/${s.slug}`,
        }));

    const relatedServiceItems = SERVICES.slice(0, 3).map((s: any) => ({
        title: s.title,
        description: s.description,
        href: `/services/${s.slug}`,
    }));

    const relatedCaseStudyItems = CASE_STUDIES.slice(0, 3).map((c: any) => ({
        title: c.title,
        description: c.description,
        href: `/case-studies/${c.slug}`,
        badge: c.industry,
    }));

    const solutionSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": solution.title,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "description": solution.description,
        "provider": {
            "@type": "Organization",
            "name": "ProHostix",
            "url": "https://www.prohostix.com"
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(solutionSchema) }}
            />
            <SolutionDetailClient solution={solution} />
            <RelatedInternalLinks
                heading="Explore More Solutions & Capabilities"
                subheading="See how our engineering services and custom platforms work together in production."
                groups={[
                    {
                        title: 'More Solutions',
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
                    {
                        title: 'Case Studies',
                        viewAllHref: '/case-studies',
                        viewAllLabel: 'All Work',
                        items: relatedCaseStudyItems,
                    },
                ]}
            />
        </>
    );
}
