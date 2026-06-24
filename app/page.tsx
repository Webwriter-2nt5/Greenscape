import { Hero } from '@/components/Hero';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { Stats } from '@/components/Stats';
import { PortfolioSection } from '@/components/PortfolioSection';
import { Testimonials } from '@/components/Testimonials';
import { CTA } from '@/components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <PortfolioSection />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}
