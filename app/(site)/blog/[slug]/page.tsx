import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogDetailClient from '@/components/blog/BlogDetailClient';
import RelatedInternalLinks from '@/components/common/RelatedInternalLinks';
import { SERVICES, SOLUTIONS, CASE_STUDIES } from '@/data/staticContent';
import { blogContent } from '@/config/blog/blogContent';
import { getAbsoluteImageUrl } from '@/utils/imageUrl';
export const dynamic = 'force-dynamic';

// Define Post type to match what we expect
interface BlogPost {
    _id?: string;
    title: string;
    excerpt: string;
    content?: string;
    image: string;
    date?: string;
    createdAt?: string;
    readTime?: string;
    category?: string;
    author?: string;
    slug?: string;
    seo?: {
        title?: string;
        description?: string;
        keywords?: string[];
    };
}

/**
 * Fetches the base URL for server-side requests.
 */
const getBaseUrl = () => {
    return process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";
};

// generateStaticParams removed to avoid build-time ECONNREFUSED errors.
// Since the page is force-dynamic, it will be rendered on demand.

async function getPost(slug: string): Promise<BlogPost | null> {
    try {
        // Try fetching from API
        const apiUrl = getBaseUrl();
        const res = await fetch(`${apiUrl}/blogs`, { next: { revalidate: 60 } });

        if (res.ok) {
            const apiBlogs: BlogPost[] = await res.json();
            const found = apiBlogs.find((p: any) => p.slug === slug || p._id === slug);
            if (found) {
                return {
                    ...found,
                    image: getAbsoluteImageUrl(found.image)
                };
            }
        }
    } catch (e) {
        // console.warn("API error, falling back to static search", e);
    }

    // Fallback static
    // blogContent.posts might be typed if I check the file, but assumed any here for safety
    const staticPost = (blogContent as any).posts.find((p: any) => p.slug === slug);
    if (staticPost) {
        return {
            ...staticPost,
            image: getAbsoluteImageUrl(staticPost.image)
        };
    }

    return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return { title: 'Post Not Found' };

    return {
        title: post.seo?.title || post.title,
        description: post.seo?.description || post.excerpt,
        keywords: post.seo?.keywords || [post.category || 'Technology'],
        openGraph: {
            images: [post.image],
            type: 'article',
        },
        alternates: {
            canonical: `/blog/${slug}`,
            languages: {
                'x-default': `/blog/${slug}`,
                'en': `/blog/${slug}`,
            }
        }
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }): Promise<React.ReactElement> {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        return notFound();
    }

    const relatedServiceItems = SERVICES.slice(0, 3).map((s: any) => ({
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

    const blogSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt,
        "image": post.image,
        "author": {
            "@type": "Person",
            "name": post.author || "ProHostix Team"
        },
        "publisher": {
            "@type": "Organization",
            "name": "ProHostix",
            "logo": {
                "@type": "ImageObject",
                "url": "https://www.prohostix.com/logo.png"
            }
        },
        "datePublished": post.date || post.createdAt || new Date().toISOString(),
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://www.prohostix.com/blog/${slug}`
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
            />
            <BlogDetailClient post={post} />
            <RelatedInternalLinks
                heading="Explore Our Services, Solutions & Work"
                subheading="Turn insights into execution with ProHostix custom engineering teams."
                groups={[
                    {
                        title: 'Engineering Services',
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
