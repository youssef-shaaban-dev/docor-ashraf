'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import LanguageSwitcher from './LanguageSwitcher';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const t = useTranslations('Navbar');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 px-4 ${scrolled ? 'pt-4' : 'pt-6'}`}>
            <div className={`container mx-auto max-w-5xl transition-all duration-500 rounded-[2rem] border border-white/20 bg-background/60 backdrop-blur-xl shadow-2xl ${scrolled ? 'py-3' : 'py-5'}`}>
                <div className="flex items-center justify-between px-6 md:px-10">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 21a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2Z" />
                                <path d="M18.6 3.4a4.5 4.5 0 0 0-6.4 0l-.2.2-.2-.2a4.5 4.5 0 0 0-6.4 0 4.5 4.5 0 0 0 0 6.4L12 16.2l6.6-6.4a4.5 4.5 0 0 0 0-6.4Z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground">
                            Dr. <span className="text-primary text-2xl">Ashraf</span>
                        </span>
                    </Link>

                    <nav className="hidden md:flex gap-10">
                        {['about', 'diseases', 'faq'].map((item) => (
                            <Link
                                key={item}
                                href={`#${item}`}
                                className="text-sm font-bold text-foreground/70 hover:text-primary transition-all relative group"
                            >
                                {t(item)}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-6">
                        <div className="scale-90 md:scale-100">
                            <LanguageSwitcher />
                        </div>
                        <Link
                            href="#footer"
                            className="hidden md:inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-xl transition-all hover:bg-primary/90 hover:-translate-y-0.5"
                        >
                            {t('book_appointment')}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
