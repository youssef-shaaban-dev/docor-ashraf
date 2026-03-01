'use client';

import React, { use } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ChevronRight, CheckCircle2, HeartPulse, Stethoscope } from 'lucide-react';

interface DiseasePageProps {
    params: Promise<{ id: string; locale: string }>;
}

export default function DiseaseDetailPage({ params }: DiseasePageProps) {
    const { id } = use(params);
    const t = useTranslations('DiseaseDetails');
    const locale = useLocale();

    const containerRef = useScrollReveal('.reveal-item', {
        stagger: 0.2,
        start: 'top 85%'
    });

    const diseaseKey = id as 'adhd' | 'bedwetting' | 'fears' | 'developmental';

    // Fallback if key doesn't exist (though routing should handle it)
    if (!['adhd', 'bedwetting', 'fears', 'developmental'].includes(id)) {
        return <div>Disease not found</div>;
    }

    const symptoms = t.raw(`${diseaseKey}.symptoms`) as string[];

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
            <Navbar />

            <main className="flex-1 pt-32 pb-24">
                <div ref={containerRef} className="container mx-auto px-4 max-w-6xl">
                    {/* Hero Section with 3D */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                        <div className="reveal-item space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold border border-primary/20">
                                <HeartPulse className="w-4 h-4" />
                                <span>{locale === 'ar' ? 'معلومات طبية موثوقة' : 'Trusted Medical Info'}</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground leading-[1.1]">
                                {t(`${diseaseKey}.title`)}
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                {t(`${diseaseKey}.overview`)}
                            </p>
                            <div className="pt-4">
                                <button className="h-14 px-8 rounded-full bg-primary text-primary-foreground font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                                    {locale === 'ar' ? 'احجز استشارة الآن' : 'Book a Consultation'}
                                </button>
                            </div>
                        </div>

                        <div className="reveal-item relative aspect-square lg:aspect-auto h-[400px] lg:h-[500px]">
                            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-secondary/20 rounded-[3rem] -rotate-2 blur-2xl"></div>
                            <div className="relative z-10 w-full h-full rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl">
                                <Image
                                    src={id === 'adhd' ? "https://images.unsplash.com/photo-1551076805-e185994b150c?auto=format&fit=crop&q=80&w=800" :
                                        id === 'fears' ? "https://images.unsplash.com/photo-1544333334-a69f2117560e?auto=format&fit=crop&q=80&w=800" :
                                            "https://images.unsplash.com/photo-1502740479796-6199b6858c21?auto=format&fit=crop&q=80&w=800"}
                                    alt={t(`${diseaseKey}.title`)}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {/* Symptoms */}
                        <div className="reveal-item space-y-8 p-10 bg-muted/30 rounded-[3rem] border border-border">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary-foreground">
                                    <Stethoscope className="w-6 h-6" />
                                </div>
                                <h2 className="text-3xl font-bold tracking-tight">
                                    {locale === 'ar' ? 'الأعراض الشائعة' : 'Common Symptoms'}
                                </h2>
                            </div>
                            <ul className="space-y-4">
                                {symptoms.map((symptom, idx) => (
                                    <li key={idx} className="flex items-start gap-3 group">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                                        <span className="text-lg text-muted-foreground leading-snug">{symptom}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Therapy */}
                        <div className="reveal-item space-y-8 p-10 bg-primary/5 rounded-[3rem] border border-primary/10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                                    <HeartPulse className="w-6 h-6" />
                                </div>
                                <h2 className="text-3xl font-bold tracking-tight">
                                    {locale === 'ar' ? 'منهجنا في العلاج' : 'Our Therapy Approach'}
                                </h2>
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed italic">
                                {t(`${diseaseKey}.therapy`)}
                            </p>
                            <div className="pt-4 flex flex-col gap-4">
                                <div className="p-6 bg-white rounded-2xl shadow-sm border border-border flex items-center gap-4">
                                    <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center font-bold text-primary">01</div>
                                    <div className="font-bold">{locale === 'ar' ? 'تقييم نفسي شامل' : 'Comprehensive Assessment'}</div>
                                </div>
                                <div className="p-6 bg-white rounded-2xl shadow-sm border border-border flex items-center gap-4">
                                    <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center font-bold text-primary">02</div>
                                    <div className="font-bold">{locale === 'ar' ? 'خطة علاج مخصصة' : 'Customized Treatment Plan'}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
