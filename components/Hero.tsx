'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const t = useTranslations('Hero');
    const container = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text Stagger Reveal on Load
            gsap.fromTo('.hero-anim',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
            );

            // Parallax Scroll Effect
            if (imgRef.current) {
                gsap.to(imgRef.current, {
                    y: 60,
                    ease: "none",
                    scrollTrigger: {
                        trigger: container.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true
                    }
                });
            }
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-[calc(100vh-4rem)] container mx-auto px-4 py-8 md:py-12 gap-8 md:gap-12 bg-background overflow-hidden">
            <div className="flex-1 text-center md:text-start rtl:md:text-right relative z-20">
                <h1 className="hero-anim text-4xl md:text-7xl font-bold mb-6 tracking-tight text-foreground leading-tight">
                    {t('title')}
                </h1>
                <p className="hero-anim text-lg md:text-2xl text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0">
                    {t('subtitle')}
                </p>
                <div className="hero-anim flex flex-wrap gap-4 justify-center md:justify-start">
                    <button className="h-12 px-8 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1">
                        {t('cta_primary')}
                    </button>
                    <button className="h-12 px-8 rounded-full bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all hover:-translate-y-1">
                        {t('cta_secondary')}
                    </button>
                </div>
            </div>

            <div className="flex-1 hero-anim relative flex justify-center w-full max-w-md md:max-w-xl z-10" ref={imgRef}>
                <div className="relative w-full aspect-4/5 bg-secondary/30 rounded-[3.5rem] overflow-hidden border-8 border-white shadow-2xl flex items-center justify-center group">
                    <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent z-10 group-hover:opacity-75 transition-opacity duration-500"></div>
                    <Image
                        src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
                        alt="Dr. Ashraf - Pediatric Psychiatrist"
                        fill
                        className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                        priority
                    />
                </div>
                {/* Visual Decoration Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-full blur-3xl opacity-60"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-40"></div>
            </div>
        </section>
    );
}
