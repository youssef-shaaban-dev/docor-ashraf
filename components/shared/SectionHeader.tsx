'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    center?: boolean;
}

export default function SectionHeader({ title, subtitle, center = true }: SectionHeaderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(lineRef.current,
                { width: "0%", opacity: 0 },
                {
                    width: "100px",
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                    }
                }
            );

            gsap.fromTo('.header-text',
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`mb-16 space-y-4 ${center ? 'text-center' : 'text-start'}`}
        >
            <h2 className="header-text text-4xl md:text-5xl font-bold text-primary tracking-tight">
                {title}
            </h2>
            <div
                ref={lineRef}
                className={`h-1.5 bg-secondary rounded-full ${center ? 'mx-auto' : ''}`}
            />
            {subtitle && (
                <p className="header-text text-lg text-muted-foreground max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
