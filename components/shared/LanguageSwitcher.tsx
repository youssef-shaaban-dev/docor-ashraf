'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const handleLanguageChange = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale });
    };

    return (
        <div className="flex gap-1 bg-muted/50 rounded-full p-1 border border-border">
            {['en', 'ar', 'tr'].map((l) => (
                <button
                    key={l}
                    onClick={() => handleLanguageChange(l)}
                    className={`px-3 py-1 text-sm font-medium transition-colors rounded-full ${locale === l ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted/80'
                        }`}
                >
                    {l.toUpperCase()}
                </button>
            ))}
        </div>
    );
}
