'use client';

import { Facebook, Instagram, X, Mail, Send, Loader2, CheckCircle2, Globe } from "lucide-react";
import * as LucideIcons from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import api from "../../utils/api";
import { fetchSettings } from "../../features/settings/settingsSlice";

const Footer = () => {
    const dispatch = useDispatch();
    const { data: settings } = useSelector((state: any) => state.settings);
    const [socialLinks, setSocialLinks] = useState<any[]>([]);

    useEffect(() => {
        // @ts-ignore
        dispatch(fetchSettings());
        fetchSocialLinks();
    }, [dispatch]);

    const fetchSocialLinks = async () => {
        try {
            const res: any = await api.get('/social-links');
            setSocialLinks(res || []);
        } catch {
            // The public site has static social-link fallbacks. CMS data is
            // optional here, so an unavailable API should not trigger the
            // Next.js development error overlay.
            setSocialLinks([]);
        }
    };

    return (
        <footer className="w-full bg-[#050505] border-t border-white/5 py-20 px-6 md:px-12 lg:px-16 relative overflow-hidden">
            {/* Ambient Background Elements */}
            <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-12 lg:gap-24 mb-10">
                    {/* Brand & Mission Section */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        <Link href="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-3 mb-5 group transition-transform hover:scale-105 duration-300">
                            <div className="w-10 h-10 flex items-center justify-center bg-transparent transition-all relative">
                                <Image src="/logo.png" alt="Logo" fill className="object-contain pointer-events-none" sizes="40px" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">{settings?.companyName || "ProHostix"}</span>
                        </Link>
                        <p className="text-white/50 text-base leading-loose max-w-sm mb-6">
                            Architecting high-performance digital ecosystems with precision-engineered AI solutions for the forward-thinking enterprise.
                        </p>

                        <div className="flex gap-4">
                            {socialLinks.length > 0 ? (
                                socialLinks.map((social: any, i) => {
                                    const IconComponent = (LucideIcons as any)[social.icon] || Globe;
                                    return (
                                        <a
                                            key={i}
                                            href={social.url || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title={social.platform}
                                            aria-label={`Visit our ${social.platform} page`}
                                            className="w-10 h-10 flex items-center justify-center bg-white/[0.03] border border-white/10 rounded-xl text-white/40 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all duration-300"
                                        >
                                            <IconComponent size={20} />
                                        </a>
                                    );
                                })
                            ) : (
                                [
                                    { icon: Facebook, href: settings?.socialLinks?.facebook, label: 'Facebook' },
                                    { icon: Instagram, href: settings?.socialLinks?.instagram, label: 'Instagram' },
                                    { icon: LucideIcons.X, href: settings?.socialLinks?.x, label: 'X (Twitter)' }
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit our ${social.label} page`}
                                        className="w-10 h-10 flex items-center justify-center bg-white/[0.03] border border-white/10 rounded-xl text-white/40 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all duration-300"
                                    >
                                        <social.icon size={20} />
                                    </a>
                                ))
                            )}
                            <a
                                href={`mailto:${settings?.contactEmail || "info@prohostix.com"}`}
                                title="Send Email"
                                aria-label="Send email"
                                className="w-10 h-10 flex items-center justify-center bg-white/[0.03] border border-white/10 rounded-xl text-white/40 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all duration-300"
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Navigation Links Sections */}
                    {/* Navigation Links Sections */}
                    <div className="grid grid-cols-3 gap-6 md:gap-12 lg:gap-16 w-full justify-between text-center lg:text-left items-start justify-items-center lg:justify-items-start">
                        <div className="flex flex-col gap-6 items-center lg:items-start">
                            <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] opacity-90 border-b border-emerald-500/20 pb-2 w-fit">Company</h4>
                            <div className="flex flex-col gap-3">
                                <Link href="/company" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">About Us</Link>
                                <Link href="/company/ceo" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">Leadership</Link>
                                <Link href="/case-studies" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">Case Studies</Link>
                                <Link href="/blog" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">Insights</Link>
                                <Link href="/careers" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">Careers</Link>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6 items-center lg:items-start">
                            <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] opacity-90 border-b border-emerald-500/20 pb-2 w-fit">Solutions</h4>
                            <div className="flex flex-col gap-3">
                                <Link href="/solutions/crm-solutions" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">CRM Platform</Link>
                                <Link href="/solutions/erp-systems" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">ERP Systems</Link>
                                <Link href="/solutions" onClick={() => window.scrollTo(0, 0)} className="text-white/40 hover:text-emerald-400 transition-colors text-sm hover:translate-x-1 duration-300 inline-block">All Scope</Link>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6 items-center lg:items-start">
                            <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] opacity-90 border-b border-emerald-500/20 pb-2 w-fit">Contact</h4>
                            <div className="flex flex-col gap-3 text-sm text-white/40">
                                <p className="mb-1">Kochi & Noida</p>
                                <a href={`tel:${settings?.contactPhone || "+91 99586 69738"}`} className="hover:text-emerald-400 transition-colors">{settings?.contactPhone || "+91 99586 69738"}</a>
                                <a href={`mailto:${settings?.contactEmail || "info@prohostix.com"}`} className="hover:text-emerald-400 transition-colors">{settings?.contactEmail || "info@prohostix.com"}</a>
                                <Link href="/lets-talk" onClick={() => window.scrollTo(0, 0)} className="mt-2 inline-flex items-center justify-center px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg transition-colors text-xs uppercase tracking-wider">
                                    Let's Talk
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                        <p className="text-white/30 text-xs tracking-wide">
                            © {new Date().getFullYear()} {settings?.companyName || "ProHostix"}. All Rights Reserved.
                        </p>
                        <div className="hidden sm:block h-1 w-1 rounded-full bg-white/10" />
                        <Link href="/privacy" onClick={() => window.scrollTo(0, 0)} className="text-white/30 hover:text-white transition-colors text-xs">Privacy Policy</Link>
                        <div className="hidden sm:block h-1 w-1 rounded-full bg-white/10" />
                        <Link href="/terms" onClick={() => window.scrollTo(0, 0)} className="text-white/30 hover:text-white transition-colors text-xs">Terms of Service</Link>
                    </div>

                    {/* D&B DUNS Registered Seal */}
                    <div className="flex items-center justify-center shrink-0">
                        <iframe
                            id="Iframe1"
                            src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
                            title="Dun & Bradstreet D-U-N-S Registered Seal"
                            width="114"
                            height="97"
                            frameBorder="0"
                            scrolling="no"
                            referrerPolicy="origin-when-cross-origin"
                            className="border-0 bg-transparent overflow-hidden"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
