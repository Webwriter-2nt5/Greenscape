import { CTA } from '@/components/CTA';
import { Leaf, Award, Users, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'About Us | GreenScape Innovations',
  description: 'The premier luxury sustainable landscaping company.',
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <div className="bg-[var(--color-primary-green)] text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <h1 className="font-sora text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Pioneering the intersection of organic beauty and cutting-edge ecological engineering since 2019.
          </p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-sora text-3xl md:text-4xl font-bold text-[var(--color-deep-charcoal)] mb-6">
              Nature Perfected, <br/><span className="text-[var(--color-primary-green)]">Sustainably Engineered.</span>
            </h2>
            <p className="font-inter text-gray-600 leading-relaxed mb-6">
              Founded on the principle that luxury and sustainability are not mutually exclusive, GreenScape Innovations has grown into a leading force in high-end landscaping. We believe that your outdoor space should be a personal sanctuary that gives back to the environment.
            </p>
            <p className="font-inter text-gray-600 leading-relaxed mb-8">
              Our team of expert horticulturists, architectural designers, and environmental engineers work cohesively to craft landscapes that are as resilient as they are beautiful. From AI-assisted master planning to meticulous, organic maintenance, we guarantee excellence at every stage.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <Award className="w-8 h-8 text-[var(--color-accent-gold)]" />
                <span className="font-sora font-semibold text-[var(--color-deep-charcoal)]">Award Winning</span>
              </div>
              <div className="flex flex-col gap-2">
                <ShieldCheck className="w-8 h-8 text-[var(--color-accent-gold)]" />
                <span className="font-sora font-semibold text-[var(--color-deep-charcoal)]">10-Year Guarantee</span>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/seed/about/800/1200" alt="Team at work" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
