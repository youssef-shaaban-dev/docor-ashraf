'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from './shared/SectionHeader';

export default function About() {
    const t = useTranslations('About');
    const containerRef = useScrollReveal('.reveal-item', {
        stagger: 0.2,
        start: 'top 85%'
    });

    return (
        <section ref={containerRef} id="about" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <SectionHeader title={t('title')} />

                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 reveal-item relative">
                        <div className="absolute -inset-4 bg-secondary rounded-[3rem] -rotate-3 z-0 opacity-50"></div>
                        <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-xl z-10 aspect-square">
                            <Image
                                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
                                alt="Caring for children - Dr. Ashraf"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex-1 space-y-6">
                        <p className="reveal-item text-xl text-muted-foreground leading-relaxed">
                            {t('description')}
                        </p>
                        <div className="pt-4 grid grid-cols-2 gap-4">
                            <div className="reveal-item p-6 bg-muted rounded-3xl border-b-8 border-primary shadow-sm hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-primary text-3xl mb-1">15+</h4>
                                <p className="text-sm font-semibold opacity-70">{t('years_exp')}</p>
                            </div>
                            <div className="reveal-item p-6 bg-muted rounded-3xl border-b-8 border-secondary shadow-sm hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-secondary-foreground text-3xl mb-1">2000+</h4>
                                <p className="text-sm font-semibold opacity-70">{t('children_helped')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
