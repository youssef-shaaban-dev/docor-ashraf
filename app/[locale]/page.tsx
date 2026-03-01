import Navbar from '@/components/shared/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Features from '@/components/Features';
import Diseases from '@/components/Diseases';
import FAQ from '@/components/FAQ';
import Footer from '@/components/shared/Footer';

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
            <Navbar />

            <main className="flex-1">
                <Hero />
                <About />
                <Features />
                <Diseases />
                <FAQ />
            </main>

            <Footer />
        </div>
    );
}
