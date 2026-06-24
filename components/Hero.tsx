'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const headline = "Nature Perfected, Sustainably Engineered.";
  const words = headline.split(" ");

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-transparent">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-[var(--color-primary-green)] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-150px] left-[-50px] w-[500px] h-[500px] bg-[var(--color-accent-gold)] rounded-full opacity-10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-50px] text-[400px] font-bold text-[var(--color-primary-green)]/5 pointer-events-none select-none leading-none z-0">
        G
      </div>

      {/* Interactive Cursor Follower */}
      <motion.div 
        className="absolute w-96 h-96 rounded-full bg-[var(--color-primary-green)]/5 blur-3xl pointer-events-none z-0"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 50, mass: 0.5 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center w-full">
        
        {/* Left Content Pane */}
        <div className="w-full md:w-[55%] flex flex-col justify-center pr-0 md:pr-12 text-left">
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-[var(--color-accent-gold)]"></div>
            <span className="text-[var(--color-accent-gold)] font-semibold text-xs tracking-[0.3em] uppercase italic font-serif">
              Luxury Residential Landscape
            </span>
          </motion.div>

          {/* Staggered Headline */}
          <h1 className="font-serif text-5xl md:text-[84px] leading-[0.85] font-bold tracking-tighter mb-8 italic text-[var(--color-deep-charcoal)]">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, rotateX: -30 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1 * i,
                  type: "spring",
                  damping: 20,
                }}
                className="inline-block mr-[0.25em]"
              >
                {word === "Sustainably" ? (
                  <span className="text-[var(--color-primary-green)] not-italic">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-sans text-lg text-[var(--color-deep-charcoal)]/70 leading-relaxed mb-10 max-w-md"
          >
            Transforming premium properties with AI-driven design, native plant restoration, and smart eco-systems. Backed by a 10-year installation guarantee.
          </motion.p>

          {/* CTA Buttons & Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-[var(--color-accent-gold)]/20 blur-lg rounded-full"></div>
              <Link href="/contact" className="relative px-8 py-4 bg-[var(--color-primary-green)] text-white rounded-full flex items-center gap-4 border border-[var(--color-primary-green)] font-medium transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[var(--color-primary-green)]/20">
                Free Design Consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </Link>
            </div>

            <div className="flex -space-x-3 items-center">
              <div className="w-10 h-10 rounded-full border-2 border-[var(--color-neutral-cream)] bg-[var(--color-deep-charcoal)]"></div>
              <div className="w-10 h-10 rounded-full border-2 border-[var(--color-neutral-cream)] bg-[var(--color-primary-green)]"></div>
              <div className="w-10 h-10 rounded-full border-2 border-[var(--color-neutral-cream)] bg-[var(--color-accent-gold)]"></div>
              <div className="flex items-center pl-6 text-xs font-bold uppercase tracking-widest text-[var(--color-deep-charcoal)]/40">
                +1.2k Happy Clients
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Content Pane - Visual Showcase */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden md:block w-[45%] relative mt-16 md:mt-0 h-[500px]"
        >
          <div className="absolute inset-0 bg-[var(--color-primary-green)]/10 rounded-[40px] rotate-3"></div>
          <div className="absolute inset-0 bg-[var(--color-deep-charcoal)] rounded-[40px] flex flex-col overflow-hidden border border-white/10">
            <div className="flex-1 bg-gradient-to-br from-[var(--color-primary-green)] to-[var(--color-deep-charcoal)] relative">
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 100 C 20 0, 50 0, 100 100 Z" fill="var(--color-accent-gold)" />
                  <path d="M20 100 C 40 40, 70 40, 120 100 Z" fill="white" />
                </svg>
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <span className="text-[10px] text-[var(--color-accent-gold)] uppercase tracking-widest font-bold block mb-1">Project Spotlight</span>
                <h3 className="text-white text-xl font-bold italic mb-2 font-serif">The Azure Heights Estate</h3>
                <div className="flex justify-between items-end">
                  <p className="text-white/60 text-[10px] max-w-[200px]">A 4-acre smart restoration featuring native species and intelligent drip-irrigation.</p>
                  <span className="text-white font-mono text-xs">Featured</span>
                </div>
              </div>
            </div>
            {/* Stats Ribbon */}
            <div className="h-20 bg-[var(--color-accent-gold)] flex items-center justify-around px-4">
              <div className="text-center">
                <div className="text-[var(--color-deep-charcoal)] font-bold text-xl">15+</div>
                <div className="text-[var(--color-deep-charcoal)]/60 text-[8px] uppercase tracking-tighter">Expert Designers</div>
              </div>
              <div className="w-[1px] h-8 bg-[var(--color-deep-charcoal)]/10"></div>
              <div className="text-center">
                <div className="text-[var(--color-deep-charcoal)] font-bold text-xl">10YR</div>
                <div className="text-[var(--color-deep-charcoal)]/60 text-[8px] uppercase tracking-tighter">Guaranteed Work</div>
              </div>
              <div className="w-[1px] h-8 bg-[var(--color-deep-charcoal)]/10"></div>
              <div className="text-center">
                <div className="text-[var(--color-deep-charcoal)] font-bold text-xl">98%</div>
                <div className="text-[var(--color-deep-charcoal)]/60 text-[8px] uppercase tracking-tighter">Eco-Score</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[10px] tracking-widest text-[var(--color-deep-charcoal)]/40 uppercase">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-deep-charcoal)]/20 to-transparent"
          />
        </motion.div>

      </div>
    </section>
  );
}
