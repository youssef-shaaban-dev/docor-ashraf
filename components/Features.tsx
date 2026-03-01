'use client';
import { useTranslations } from 'next-intl';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from './shared/SectionHeader';
import { Heart, Users, ShieldCheck, Microscope } from 'lucide-react';

export default function Features() {
    const t = useTranslations('Features');
    const containerRef = useScrollReveal('.reveal-item', {
        stagger: 0.15,
        start: 'top 85%'
    });

    const features = [
        { key: 'f1', icon: Heart, color: 'text-primary', bg: 'bg-primary/10', span: 'md:col-span-2' },
        { key: 'f2', icon: Users, color: 'text-secondary-foreground', bg: 'bg-secondary/20', span: 'md:col-span-1' },
        { key: 'f3', icon: ShieldCheck, color: 'text-secondary-foreground', bg: 'bg-secondary/20', span: 'md:col-span-1' },
        { key: 'f4', icon: Microscope, color: 'text-primary', bg: 'bg-primary/10', span: 'md:col-span-2' }
    ];

    return (
        <section ref={containerRef} className="py-32 px-4 bg-muted/30 relative z-10 border-y border-border overflow-hidden">
            {/* Background decorative element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <SectionHeader title={t('title')} />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[180px]">
                    {features.map((item, idx) => (
                        <div
                            key={item.key}
                            className={`reveal-item group relative p-8 rounded-[2.5rem] bg-card border border-border shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden ${item.span} flex flex-col justify-center opacity-0`}
                        >
                            {/* Animated SVG Border Beam */}
                            <svg className="border-beam-svg">
                                <rect
                                    width="100%"
                                    height="100%"
                                    className="border-beam-path"
                                />
                            </svg>

                            {/* Hover highlight gradient */}
                            <div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10">
                                <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center ${item.color} mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300">
                                    {t(`${item.key}.title`)}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed font-light line-clamp-2 md:line-clamp-none">
                                    {t(`${item.key}.desc`)}
                                </p>
                            </div>

                            {/* Decorative number for bento feel */}
                            <span className="absolute bottom-6 right-8 text-8xl font-black text-foreground/5 pointer-events-none select-none group-hover:text-primary/10 transition-colors duration-500">
                                0{idx + 1}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
