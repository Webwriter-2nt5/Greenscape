import { ServicesShowcase } from '@/components/ServicesShowcase';
import { CTA } from '@/components/CTA';

export const metadata = {
  title: 'Services | GreenScape Innovations',
  description: 'Comprehensive landscaping solutions tailored for high-end residential and commercial properties.',
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <div className="bg-[var(--color-primary-green)] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <h1 className="font-sora text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            From visionary design to meticulous maintenance, we provide end-to-end solutions for luxury landscapes.
          </p>
        </div>
      </div>
      <ServicesShowcase />
      <CTA />
    </div>
  );
}
