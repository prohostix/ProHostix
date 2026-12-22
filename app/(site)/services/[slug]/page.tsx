import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailClient from '@/components/services/ServiceDetailClient';
import RelatedInternalLinks from '@/components/common/RelatedInternalLinks';
import { SERVICES, SOLUTIONS, CASE_STUDIES } from '@/data/staticContent';
import { getAbsoluteImageUrl } from '@/utils/imageUrl';
export const dynamic = 'force-dynamic';

async function getService(slug: string) {
    // Rely on On-demand rendering (force-dynamic) to fetch from API at runtime
    // Static fallback for build/fallback
    return SERVICES.find((s: any) => s.slug === slug);
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const service = await getService(slug);
    if (!service) return { title: 'Service Not Found' };

    return {
        title: service.title,
        description: service.description,
        keywords: service.techStack || [],
        openGraph: {
            images: service.illustration ? [getAbsoluteImageUrl(service.illustration)] : [],
        },
        alternates: {
            canonical: `/services/${slug}`,
            languages: {
                'x-default': `/services/${slug}`,
                'en': `/services/${slug}`,
            }
        }
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = await getService(slug);

    if (!service) {
        return notFound();
    }

    const relatedServiceItems = (
        service.relatedServices?.length
            ? SERVICES.filter((s: any) => service.relatedServices.includes(s.slug))
            : SERVICES.filter((s: any) => s.slug !== slug)
    )
        .slice(0, 3)
        .map((s: any) => ({
            title: s.title,
            description: s.description,
            href: `/services/${s.slug}`,
        }));

    const relatedSolutionItems = SOLUTIONS.slice(0, 3).map((s: any) => ({
        title: s.title,
        description: s.description,
        href: `/solutions/${s.slug}`,
    }));

    const relatedCaseStudyItems = CASE_STUDIES.slice(0, 3).map((c: any) => ({
        title: c.title,
        description: c.description,
        href: `/case-studies/${c.slug}`,
        badge: c.industry,
    }));

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": service.title,
        "description": service.description,
        "provider": {
            "@type": "Organization",
            "name": "ProHostix",
            "url": "https://www.prohostix.com"
        },
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Service Capabilities",
            "itemListElement": (service.techStack || []).map((tech: string, index: number) => ({
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": tech
                }
            }))
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <ServiceDetailClient service={service} />
            <RelatedInternalLinks
                heading="Related Services, Solutions & Work"
                subheading="Explore complementary engineering services, enterprise platforms, and real-world deployments."
                groups={[
                    {
                        title: 'Related Services',
                        viewAllHref: '/services',
                        viewAllLabel: 'All Services',
                        items: relatedServiceItems,
                    },
                    {
                        title: 'Enterprise Solutions',
                        viewAllHref: '/solutions',
                        viewAllLabel: 'All Solutions',
                        items: relatedSolutionItems,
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
