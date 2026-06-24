'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Droplets, Trees, Home, Building2, Sun, Sprout } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    id: 'design',
    title: 'Landscape Design',
    description: 'AI-assisted conceptualization and master planning for luxurious outdoor living spaces.',
    icon: Home,
    price: '$500 - $2k',
  },
  {
    id: 'maintenance',
    title: 'Estate Maintenance',
    description: 'Quarterly and monthly horticultural care to keep your grounds pristine year-round.',
    icon: Trees,
    price: 'From $299/mo',
  },
  {
    id: 'hardscaping',
    title: 'Custom Hardscaping',
    description: 'Stone patios, retaining walls, and custom fire features built to endure.',
    icon: Building2,
    price: '$5k - $50k',
  },
  {
    id: 'irrigation',
    title: 'Smart Irrigation',
    description: 'Water-efficient, weather-predictive systems that reduce waste by up to 40%.',
    icon: Droplets,
    price: '$2k - $10k',
  },
  {
    id: 'lighting',
    title: 'Ambient Lighting',
    description: 'Architectural and landscape lighting to enhance safety and nighttime aesthetics.',
    icon: Sun,
    price: 'Custom',
  },
  {
    id: 'restoration',
    title: 'Native Restoration',
    description: 'Eco-friendly planting strategies utilizing drought-resistant native flora.',
    icon: Sprout,
    price: 'Custom',
  },
];

export function ServicesShowcase() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-32 bg-transparent relative overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif italic text-4xl md:text-5xl font-bold text-[var(--color-deep-charcoal)] mb-6">
            Signature Services
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive landscaping solutions tailored for high-end residential and commercial properties.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} inView={inView} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <Link href="/services" className="inline-flex items-center gap-2 font-inter font-semibold text-[var(--color-primary-green)] hover:text-[var(--color-accent-gold)] transition-colors group">
             View all services
             <motion.span
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
             >→</motion.span>
           </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index, inView }: { service: any, index: number, inView: boolean }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/services/${service.id}`} className="block h-full">
        <motion.div
          className="h-full bg-[var(--color-neutral-cream)] p-8 border border-transparent hover:border-[var(--color-primary-green)]/20 transition-colors relative overflow-hidden group flex flex-col"
          initial={{ borderRadius: "8px" }}
          whileHover={{ 
            borderRadius: "24px",
            boxShadow: "0 20px 40px -15px rgba(31, 123, 74, 0.1)"
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-green)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10 flex-grow">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm text-[var(--color-primary-green)]">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ type: "spring", stiffness: 100, damping: 10 }}
              >
                <Icon className="w-6 h-6" />
              </motion.div>
            </div>
            
            <h3 className="font-serif italic text-xl font-bold text-[var(--color-deep-charcoal)] mb-3">
              {service.title}
            </h3>
            
            <p className="font-sans text-[var(--color-deep-charcoal)]/70 mb-6 leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="relative z-10 mt-auto pt-4 border-t border-[var(--color-deep-charcoal)]/5 flex justify-between items-center">
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[var(--color-deep-charcoal)]/40">Starting at</span>
            <span className="font-sans text-[var(--color-primary-green)] font-bold">{service.price}</span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
