'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
    y?: number;
    x?: number;
    opacity?: number;
    scale?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    start?: string;
    ease?: string;
}

export function useScrollReveal(selector: string, options: ScrollRevealOptions = {}) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const {
            y = 50,
            x = 0,
            opacity = 0,
            scale = 1,
            duration = 1,
            delay = 0,
            stagger = 0.2,
            start = 'top 85%',
            ease = 'power3.out',
        } = options;

        const ctx = gsap.context(() => {
            const elements = containerRef.current?.querySelectorAll(selector);

            if (elements && elements.length > 0) {
                gsap.fromTo(elements,
                    {
                        y,
                        x,
                        opacity,
                        scale,
                    },
                    {
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: start,
                        },
                        y: 0,
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        duration,
                        delay,
                        stagger,
                        ease,
                        overwrite: 'auto'
                    }
                );
            }
        }, containerRef);

        return () => ctx.revert();
    }, [selector, options]);

    return containerRef;
}
