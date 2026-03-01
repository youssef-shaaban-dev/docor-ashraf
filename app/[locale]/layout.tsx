import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Inter, Cairo } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: '--font-cairo' });

import Preloader from '@/components/shared/Preloader';

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as "en" | "ar" | "tr")) {
        notFound();
    }

    // Providing all messages to the client
    const messages = await getMessages();

    // Direction handling
    const dir = locale === 'ar' ? 'rtl' : 'ltr';
    const fontClass = locale === 'ar' ? cairo.variable : inter.variable;

    return (
        <html lang={locale} dir={dir}>
            <body className={`${fontClass} antialiased font-sans bg-background text-foreground`}>
                <NextIntlClientProvider messages={messages}>
                    <Preloader />
                    <div id="main-content">
                        {children}
                    </div>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Hero' });

    return {
        title: {
            template: `%s | Dr. Ashraf`,
            default: `${t('title')} | Dr. Ashraf`,
        },
        description: t('subtitle'),
        keywords: locale === 'ar' ? ['طبيب نفسي للأطفال', 'ADHD', 'التبول اللاإرادي', 'تأخر دراسي'] : ['Pediatric Psychiatrist', 'ADHD', 'Bedwetting', 'Learning Delays'],
        authors: [{ name: 'Dr. Ashraf' }],
        viewport: 'width=device-width, initial-scale=1',
        robots: 'index, follow',
    };
}
