import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export interface InternalLinkItem {
    title: string;
    description?: string;
    href: string;
    badge?: string;
}

export interface InternalLinkGroup {
    title: string;
    viewAllHref: string;
    viewAllLabel: string;
    items: InternalLinkItem[];
}

interface RelatedInternalLinksProps {
    heading?: string;
    subheading?: string;
    groups: InternalLinkGroup[];
}

export default function RelatedInternalLinks({
    heading = 'Continue Exploring',
    subheading = 'Discover related services, enterprise solutions, and engineering case studies from ProHostix.',
    groups,
}: RelatedInternalLinksProps) {
    const validGroups = groups.filter((g) => g.items.length > 0);
    if (validGroups.length === 0) return null;

    return (
        <section
            aria-label={heading}
            className="w-full border-t border-white/10 bg-[#050505]/80 py-16 px-6 md:px-12 lg:px-16"
        >
            <div className="max-w-7xl mx-auto">
                <div className="mb-10 max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2">
                        ProHostix Ecosystem
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
                        {heading}
                    </h2>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed">
                        {subheading}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {validGroups.map((group) => (
                        <div
                            key={group.title}
                            className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6"
                        >
                            <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white">
                                    {group.title}
                                </h3>
                                <Link
                                    href={group.viewAllHref}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                                >
                                    <span>{group.viewAllLabel}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>

                            <ul className="flex flex-col gap-3 flex-1">
                                {group.items.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="group flex items-start justify-between gap-3 rounded-xl border border-transparent bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/30 p-3.5 transition-all duration-200"
                                        >
                                            <div className="min-w-0">
                                                {item.badge && (
                                                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-emerald-400/90 mb-1">
                                                        {item.badge}
                                                    </span>
                                                )}
                                                <div className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                                                    {item.title}
                                                </div>
                                                {item.description && (
                                                    <p className="text-xs text-white/50 line-clamp-2 mt-1 leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                            <ArrowUpRight className="w-4 h-4 shrink-0 text-white/30 group-hover:text-emerald-400 transition-colors mt-0.5" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
