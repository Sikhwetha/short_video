import Navbar from '../components/ui/navbar';
import Hero from '../components/ui/hero';
import Features from '../components/ui/features';
import Footer from '../components/ui/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      <Hero />

      {/* Logos / trust bar */}
      <section className="py-12 bg-zinc-50 dark:bg-zinc-800">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Trusted by creators everywhere
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
            <img src="/logo-youtube.svg" alt="YouTube" className="h-8 w-auto" />
            <img src="/logo-instagram.svg" alt="Instagram" className="h-8 w-auto" />
            <img src="/logo-tiktok.svg" alt="TikTok" className="h-8 w-auto" />
            <img src="/logo-mail.svg" alt="Email" className="h-8 w-auto" />
          </div>
        </div>
      </section>

      {/* Features / Highlights section */}
      <Features />

      {/* Footer */}
      <Footer />
    </div>
  );
}
