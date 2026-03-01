'use client';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from './shared/SectionHeader';

export default function Diseases() {
    const t = useTranslations('Diseases');
    const locale = useLocale();

    // Using a broader trigger area for the grid items
    const containerRef = useScrollReveal('.disease-card', {
        stagger: 0.15,
        start: 'top 85%',
        duration: 0.8
    });

    const diseaseSlugs = ['adhd', 'bedwetting', 'fears', 'developmental'];
    const images = [
        "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1536640712247-c4aa0683017a?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1484981138541-3d074aa97716?auto=format&fit=crop&q=80&w=600"
    ];

    return (
        <section id="diseases" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4" ref={containerRef}>
                <SectionHeader title={t('title')} subtitle={t('subtitle')} />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {diseaseSlugs.map((slug, i) => (
                        <Link
                            href={`/diseases/${slug}`}
                            key={slug}
                            className="disease-card group bg-card rounded-[2rem] overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-2 opacity-0"
                        >
                            <div className="aspect-[4/3] overflow-hidden relative">
                                <Image
                                    src={images[i]}
                                    alt={t(`d${i + 1}.title`)}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                                    {t(`d${i + 1}.title`)}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {t(`d${i + 1}.desc`)}
                                </p>
                                <div className="mt-4 flex items-center text-primary font-bold text-sm">
                                    {locale === 'ar' ? 'اعرف المزيد' : (locale === 'tr' ? 'Daha Fazla' : 'Learn More')}
                                    <svg className="w-4 h-4 ml-1 rtl:mr-1 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
