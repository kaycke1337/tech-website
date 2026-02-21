import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Cases from '@/components/Cases';
import Team from '@/components/Team';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Cases />
      <Team />
      <Blog />
      <CTA />
      <Footer />
    </main>
  );
}
