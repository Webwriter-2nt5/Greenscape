'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 'modern-oasis',
    title: 'Modern Oasis',
    category: 'Full Estate Transformation',
    image: 'https://picsum.photos/seed/oasis/800/600',
    colSpan: 'md:col-span-2',
  },
  {
    id: 'sustainable-retreat',
    title: 'Sustainable Retreat',
    category: 'Native Restoration',
    image: 'https://picsum.photos/seed/retreat/800/600',
    colSpan: 'md:col-span-1',
  },
  {
    id: 'corporate-plaza',
    title: 'Corporate Plaza',
    category: 'Commercial Hardscaping',
    image: 'https://picsum.photos/seed/plaza/800/600',
    colSpan: 'md:col-span-1',
  },
  {
    id: 'zen-garden',
    title: 'Zen Garden',
    category: 'Custom Design',
    image: 'https://picsum.photos/seed/zen/800/600',
    colSpan: 'md:col-span-2',
  },
];

export function PortfolioSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-32 bg-transparent relative" id="portfolio">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="font-serif italic text-4xl md:text-5xl font-bold text-[var(--color-deep-charcoal)] mb-6">
              Selected Works
            </h2>
            <p className="font-sans text-lg text-[var(--color-deep-charcoal)]/70">
              Explore our portfolio of award-winning landscapes, where sustainable engineering meets breathtaking design.
            </p>
          </div>
          <Link href="/portfolio" className="hidden md:flex items-center gap-2 font-sans font-bold text-[10px] uppercase tracking-widest text-[var(--color-primary-green)] hover:text-[var(--color-accent-gold)] transition-colors group pb-2">
             View Complete Portfolio
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`${project.colSpan} relative group overflow-hidden rounded-2xl cursor-pointer`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="relative h-80 md:h-[400px] w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-sans text-[10px] font-bold text-[var(--color-accent-gold)] uppercase tracking-widest mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-serif italic text-2xl md:text-3xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <Link href="/portfolio" className="inline-flex items-center gap-2 font-inter font-semibold text-[var(--color-primary-green)] hover:text-[var(--color-accent-gold)] transition-colors group">
             View Complete Portfolio
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </Link>
        </div>
      </div>
    </section>
  );
}
