'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-[var(--color-deep-charcoal)]/5 ${
        isScrolled
          ? 'bg-[var(--color-neutral-cream)]/90 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[var(--color-primary-green)] rounded-tr-2xl rounded-bl-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"></div>
          <span className="font-sans font-bold text-xl tracking-tighter uppercase text-[var(--color-deep-charcoal)]">
            GreenScape <span className="text-[var(--color-primary-green)]">Innovations</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-xs font-semibold uppercase tracking-widest text-[var(--color-deep-charcoal)]/60">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`transition-colors hover:text-[var(--color-primary-green)] relative group ${
                pathname === link.href ? 'text-[var(--color-primary-green)]' : ''
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-[var(--color-primary-green)] transform origin-left transition-transform duration-300 ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-4 px-6 py-3 bg-[var(--color-deep-charcoal)] text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-[var(--color-primary-green)] transition-colors"
          >
            Get an Estimate
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[var(--color-deep-charcoal)] p-2 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[var(--color-neutral-cream)] shadow-lg border-t border-gray-200 md:hidden flex flex-col"
          >
            <nav className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-6 py-4 font-sora text-lg border-b border-gray-100 last:border-none ${
                    pathname === link.href ? 'text-[var(--color-primary-green)] font-semibold' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="p-6">
                <Link
                  href="/contact"
                  className="block w-full text-center px-6 py-3 bg-[var(--color-primary-green)] text-white font-medium rounded-md"
                >
                  Get an Estimate
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
