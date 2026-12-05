'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { X, Send, CheckCircle2, User, Mail, Phone, AlertCircle, Globe } from 'lucide-react';
import { countries } from '@/config/countries';
import api from '@/utils/api';

const DELAY_MS = 20000;               // show after 20 seconds on the site
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000; // don't show again for 3 days after close/submit
const STORAGE_KEY = 'px_lead_popup_until';

const EMPTY = { name: '', email: '', countryName: 'India', countryCode: '+91', phoneNumber: '', description: '' };

const LeadPopup = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState(false);

    const skip = !pathname || pathname.startsWith('/lets-talk') || pathname.startsWith('/admin');

    useEffect(() => {
        if (skip) return;
        try {
            const until = Number(localStorage.getItem(STORAGE_KEY) || 0);
            if (until > Date.now()) return;
        } catch { /* storage blocked: still show once per page load */ }
        const t = setTimeout(() => setOpen(true), DELAY_MS);
        return () => clearTimeout(t);
    }, [skip]);

    const close = () => {
        setOpen(false);
        try { localStorage.setItem(STORAGE_KEY, String(Date.now() + SNOOZE_MS)); } catch { /* ignore */ }
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open]);

    const set = (k: string, v: string) => { setError(''); setForm(f => ({ ...f, [k]: v })); };

    const onCountry = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const c: any = countries.find((x: any) => x.code === e.target.value);
        if (c) setForm(f => ({ ...f, countryName: c.name, countryCode: c.dialCode, phoneNumber: '' }));
    };

    const onPhone = (e: React.ChangeEvent<HTMLInputElement>) => {
        const digits = e.target.value.replace(/\D/g, '');
        const c: any = countries.find((x: any) => x.name === form.countryName);
        if (c && digits.length > c.length) return;
        set('phoneNumber', digits);
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const c: any = countries.find((x: any) => x.name === form.countryName);
        if (form.name.trim().length < 2) return setError('Please enter your name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.');
        if (!form.phoneNumber || (c && form.phoneNumber.length !== c.length)) {
            return setError(`Please enter a valid ${c ? c.length : ''}-digit phone number.`);
        }
        setBusy(true);
        try {
            await api.post('/enquiries', {
                name: form.name.trim(),
                email: form.email.trim(),
                company: 'Website popup',
                role: 'Other',
                enquiryType: 'general',
                enquiryItem: 'Technical Consultation',
                country: form.countryName,
                countryCode: form.countryCode,
                phoneNumber: form.phoneNumber,
                description: form.description.trim().length >= 20
                    ? form.description.trim()
                    : `Callback request from the website popup. ${form.description.trim()}`.trim(),
                timeline: 'ASAP',
            });
            setDone(true);
            try { localStorage.setItem(STORAGE_KEY, String(Date.now() + SNOOZE_MS)); } catch { /* ignore */ }
        } catch (err) {
            setError(typeof err === 'string' ? err : 'Could not send your message. Please try again.');
        } finally {
            setBusy(false);
        }
    };

    const field = 'w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all font-medium text-sm';
    const icon = 'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-emerald-400 transition-colors z-10';

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
                    role="dialog" aria-modal="true" aria-labelledby="px-lead-title"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.97 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.6)] grid md:grid-cols-5"
                    >
                        <button onClick={close} aria-label="Close" className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors">
                            <X size={16} />
                        </button>

                        {/* Pitch panel */}
                        <div className="md:col-span-2 relative p-8 md:p-10 bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-center">
                            <div className="absolute -top-10 -left-10 w-48 h-48 bg-emerald-500/20 blur-[80px] rounded-full pointer-events-none" />
                            <span className="relative inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold uppercase tracking-widest mb-5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Free consultation
                            </span>
                            <h2 id="px-lead-title" className="relative text-3xl md:text-4xl font-light leading-[1.05] tracking-tight text-white">
                                Let&apos;s build your <span className="text-emerald-400">next product.</span>
                            </h2>
                            <p className="relative mt-4 text-sm text-white/60 leading-relaxed">
                                Tell us a little about what you need. A ProHostix expert will call you back within 24 hours with ideas, timelines and a clear plan.
                            </p>
                            <ul className="relative mt-6 space-y-2 text-sm text-white/70">
                                {['Ready-built ERP, CRM & SaaS products', 'Launch in days, not months', 'No obligation, no spam'].map(t => (
                                    <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" />{t}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Form panel */}
                        <div className="md:col-span-3 p-8 md:p-10">
                            {done ? (
                                <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-5">
                                        <CheckCircle2 className="text-emerald-500 w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Thank you!</h3>
                                    <p className="text-white/60 max-w-xs mb-6 text-sm">We&apos;ve received your details and will get back to you within 24 hours.</p>
                                    <button onClick={() => { setOpen(false); setForm(EMPTY); setDone(false); }} className="px-6 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors">Close</button>
                                </div>
                            ) : (
                                <form onSubmit={submit} noValidate className="space-y-4">
                                    <h3 className="text-lg font-bold text-white">Get a call back</h3>

                                    <div className="relative group">
                                        <User className={icon} />
                                        <input className={field} type="text" name="name" placeholder="Full name" maxLength={60} autoComplete="name" value={form.name} onChange={e => set('name', e.target.value)} />
                                    </div>
                                    <div className="relative group">
                                        <Mail className={icon} />
                                        <input className={field} type="email" name="email" placeholder="Work email" autoComplete="email" value={form.email} onChange={e => set('email', e.target.value)} />
                                    </div>

                                    <div className="flex gap-2">
                                        <div className="relative group w-[104px] shrink-0">
                                            <div className="absolute inset-0 flex items-center px-3 text-white font-bold text-sm pointer-events-none">
                                                <Globe className="w-4 h-4 mr-2 text-white/30" /><span>{form.countryCode}</span>
                                            </div>
                                            <select aria-label="Country code" value={(countries.find((c: any) => c.name === form.countryName) as any)?.code || 'IN'} onChange={onCountry} className="w-full h-12 bg-white/5 border border-white/10 rounded-xl text-transparent focus:outline-none focus:border-emerald-500/50 appearance-none cursor-pointer relative z-10">
                                                {countries.map((c: any, i: number) => (
                                                    <option key={i} value={c.code} className="bg-neutral-900 text-white">{c.flag} {c.name} ({c.dialCode})</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="relative group flex-grow">
                                            <Phone className={icon} />
                                            <input className={`${field} font-mono tracking-wider`} type="tel" name="phone" placeholder="Phone number" autoComplete="tel-national" value={form.phoneNumber} onChange={onPhone} />
                                        </div>
                                    </div>

                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/25 focus:outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all resize-none font-medium text-sm"
                                        rows={3} maxLength={1000} placeholder="What are you looking to build? (optional)"
                                        value={form.description} onChange={e => set('description', e.target.value)}
                                    />

                                    {error && (
                                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                                            <AlertCircle size={16} /><p>{error}</p>
                                        </div>
                                    )}

                                    <button type="submit" disabled={busy} className="w-full h-12 rounded-xl font-bold uppercase tracking-widest text-sm bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                                        {busy ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</> : <>Request a call back <Send size={16} /></>}
                                    </button>
                                    <p className="text-center text-white/30 text-xs">Your details stay confidential.</p>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LeadPopup;
