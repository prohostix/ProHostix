import type { Metadata } from 'next';
import CompanyClient from './CompanyClient';

export const metadata: Metadata = {
    title: 'About Us | SaaS, Software Development & IT Consulting',
    description: 'ProHostix is a SaaS, software development, and IT consulting company. Meet our leadership team and learn how we architect scalable SaaS platforms, ERP systems, and enterprise software.',
    keywords: [
        'about software company',
        'SaaS company',
        'IT consulting company',
        'software development company',
        'IT company about us',
        'custom software team',
        'software engineering company',
        'enterprise software company',
        'ProHostix about',
        'software company leadership',
        'tech company about',
    ],
    openGraph: {
        title: 'About ProHostix | SaaS, Software Development & IT Consulting',
        description: 'Meet the team behind ProHostix — architects, engineers, and IT consultants building scalable SaaS platforms and enterprise software.',
        url: 'https://www.prohostix.com/company',
    },
    alternates: {
        canonical: 'https://www.prohostix.com/company',
        languages: {
            'x-default': 'https://www.prohostix.com/company',
            'en': 'https://www.prohostix.com/company',
        }
    },
};

export default function CompanyPage() {
    return <CompanyClient />;
}
