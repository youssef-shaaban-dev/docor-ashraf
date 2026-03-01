'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useTranslations } from 'next-intl';

export default function Preloader() {
    const t = useTranslations('Loader');
    const containerRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        const paths = svgRef.current?.querySelectorAll('path');
        if (!paths || paths.length === 0) return;

        const tl = gsap.timeline({
            onComplete: () => {
                setIsVisible(false);
                document.body.style.overflow = 'auto';
                gsap.set('#main-content', { clearProps: "all" });
            }
        });

        // 1. Initial State: Hide paths
        gsap.set(Array.from(paths), { strokeDasharray: 200, strokeDashoffset: 200, opacity: 0 });

        // 2. Line Drawing Animation
        tl.to(Array.from(paths), {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 1.5,
            stagger: 0.3,
            ease: "power2.inOut"
        })
            // 3. Glitch/Glow effect
            .to(svgRef.current, {
                scale: 1.2,
                filter: "drop-shadow(0 0 20px rgba(255, 210, 161, 0.8))",
                duration: 0.4,
                ease: "back.out(1.7)"
            })
            // 4. Reveal Text
            .fromTo(textRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" },
                "-=0.2"
            )
            // 5. Curtain Reveal Exit
            .to(containerRef.current, {
                yPercent: -100,
                duration: 1.5,
                ease: "expo.inOut",
                delay: 0.8
            })
            .fromTo('#main-content',
                { y: 100, scale: 0.95, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 1.5, ease: "expo.out" },
                "-=1.5"
            );

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[9999] bg-primary flex flex-col items-center justify-center overflow-hidden"
        >
            <div className="relative flex flex-col items-center z-10 px-6">
                {/* SVG Drawing Loader - Heart Stethoscope */}
                <svg
                    ref={svgRef}
                    className="w-32 h-32 md:w-40 md:h-40 text-secondary-foreground drop-shadow-2xl"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {/* The Stethoscope Head Piece (Bottom center) */}
                    <path d="M12 21a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2Z" />
                    {/* The Stethoscope Tube forming a Heart */}
                    <path d="M18.6 3.4a4.5 4.5 0 0 0-6.4 0l-.2.2-.2-.2a4.5 4.5 0 0 0-6.4 0 4.5 4.5 0 0 0 0 6.4L12 16.2l6.6-6.4a4.5 4.5 0 0 0 0-6.4Z" />
                    {/* Link piece */}
                    <path d="M12 16.2V14" />
                </svg>

                <div ref={textRef} className="text-center mt-12 space-y-4">
                    <h2 className="text-white text-2xl md:text-4xl font-black tracking-tighter uppercase italic">
                        Dr. <span className="text-secondary-foreground">Ashraf</span>
                    </h2>
                    <div className="flex items-center gap-3 justify-center">
                        <div className="h-[1px] w-8 bg-white/20"></div>
                        <p className="text-white/40 text-xs md:text-sm tracking-[0.3em] uppercase font-bold">
                            {t('message')}
                        </p>
                        <div className="h-[1px] w-8 bg-white/20"></div>
                    </div>
                </div>
            </div>

            {/* Premium Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-white/5 rounded-full blur-[150px]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
            </div>
        </div>
    );
}
