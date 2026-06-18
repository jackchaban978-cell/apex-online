import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import PartnerLogos from '@/sections/PartnerLogos';
import Strategies from '@/sections/Strategies';
import Performance from '@/sections/Performance';
import Philosophy from '@/sections/Philosophy';
import Testimonials from '@/sections/Testimonials';
import CTA from '@/sections/CTA';

export default function Home() {
  return (
    <div className="bg-apex-bg">
      <Navigation />
      <main>
        <Hero />
        <PartnerLogos />
        <Strategies />
        <Performance />
        <Philosophy />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
