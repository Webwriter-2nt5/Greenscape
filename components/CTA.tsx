'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, MouseEvent } from 'react';
import Link from 'next/link';

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    // Max movement is 20px
    x.set(xPct * 40);
    y.set(yPct * 40);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-32 bg-[var(--color-deep-charcoal)] relative overflow-hidden">
      {/* Decorative large leaf shape in background */}
      <motion.div 
        className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-[var(--color-primary-green)] fill-current">
          <path d="M0,100 C50,100 100,50 100,0 C50,0 0,50 0,100 Z" />
        </svg>
      </motion.div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif italic text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
        >
          Ready to cultivate your <br/><span className="text-[var(--color-accent-gold)] not-italic">personal sanctuary?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-sans text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto"
        >
          Schedule a complimentary design consultation. Our AI visualizer can show you the potential of your space before we break ground.
        </motion.p>
        
        <motion.div 
          className="inline-block relative p-8 -m-8" // Add padding to expand the magnetic hit area
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.div style={{ x: mouseXSpring, y: mouseYSpring }}>
            <Link href="/contact" className="relative block group">
              {/* Shadow Layer */}
              <div className="absolute inset-0 bg-[var(--color-primary-green)]/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300 translate-y-2" />
              
              {/* Button Layer */}
              <div className="relative bg-[var(--color-primary-green)] text-white px-10 py-5 rounded-full font-sans font-bold text-xs uppercase tracking-widest overflow-hidden border border-[var(--color-primary-green)] group-hover:border-[var(--color-accent-gold)] transition-colors">
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
