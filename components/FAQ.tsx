'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from './shared/SectionHeader';

export default function FAQ() {
    const t = useTranslations('FAQ');
    const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
    const containerRef = useScrollReveal('.faq-item', {
        stagger: 0.1,
        start: 'top 85%'
    });

    const faqs = [1, 2, 3, 4];

    return (
        <section id="faq" ref={containerRef} className="py-24 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <SectionHeader title={t('title')} />
                <div className="space-y-4">
                    {faqs.map((id) => (
                        <div key={id} className="faq-item border border-border rounded-3xl overflow-hidden transition-all hover:border-primary/50 bg-secondary/5 opacity-0">
                            <button
                                className="w-full text-start rtl:text-right p-6 md:p-8 flex justify-between items-center font-bold text-foreground hover:text-primary transition-colors"
                                onClick={() => setActiveFAQ(activeFAQ === id ? null : id)}
                            >
                                <span>{t(`q${id}.question`)}</span>
                                <span className={`transition-transform duration-300 text-primary ${activeFAQ === id ? 'rotate-45 scale-125' : ''}`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                </span>
                            </button>
                            <div className={`transition-all duration-300 px-6 md:px-8 overflow-hidden ${activeFAQ === id ? 'max-h-60 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <p className="text-muted-foreground leading-relaxed italic border-l-4 border-primary/20 pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pr-4">
                                    {t(`q${id}.answer`)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
