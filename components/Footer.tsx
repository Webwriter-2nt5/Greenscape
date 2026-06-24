import Link from 'next/link';
import { Leaf, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--color-neutral-cream)] text-[var(--color-deep-charcoal)] border-t border-[var(--color-deep-charcoal)]/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 bg-[var(--color-primary-green)] rounded-tr-2xl rounded-bl-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"></div>
            <span className="font-sans font-bold text-xl tracking-tighter uppercase text-[var(--color-deep-charcoal)]">
              GreenScape <span className="text-[var(--color-primary-green)]">Innovations</span>
            </span>
          </Link>
          <p className="font-sans text-sm text-[var(--color-deep-charcoal)]/70 leading-relaxed max-w-xs">
            Nature Perfected, Sustainably Engineered. Luxury residential and commercial landscaping for the modern era.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-deep-charcoal)]/10 flex items-center justify-center hover:bg-[var(--color-deep-charcoal)] hover:text-white transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-deep-charcoal)]/10 flex items-center justify-center hover:bg-[var(--color-deep-charcoal)] hover:text-white transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-deep-charcoal)]/10 flex items-center justify-center hover:bg-[var(--color-deep-charcoal)] hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-sans text-[10px] text-[var(--color-deep-charcoal)]/40 uppercase tracking-widest mb-6">Quick Links</h4>
          <ul className="space-y-4 font-sans text-xs font-bold uppercase tracking-widest">
            <li><Link href="/" className="hover:text-[var(--color-primary-green)] transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-[var(--color-primary-green)] transition-colors">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-[var(--color-primary-green)] transition-colors">Portfolio</Link></li>
            <li><Link href="/about" className="hover:text-[var(--color-primary-green)] transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--color-primary-green)] transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-sans text-[10px] text-[var(--color-deep-charcoal)]/40 uppercase tracking-widest mb-6">Services</h4>
          <ul className="space-y-4 font-sans text-xs font-bold uppercase tracking-widest">
            <li className="text-[var(--color-primary-green)] flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[var(--color-accent-gold)] rounded-full"></span><Link href="/services/design" className="hover:text-[var(--color-primary-green)] transition-colors">Landscape Design</Link></li>
            <li><Link href="/services/maintenance" className="hover:text-[var(--color-primary-green)] transition-colors">Monthly Maintenance</Link></li>
            <li><Link href="/services/hardscaping" className="hover:text-[var(--color-primary-green)] transition-colors">Hardscaping</Link></li>
            <li><Link href="/services/irrigation" className="hover:text-[var(--color-primary-green)] transition-colors">Smart Irrigation</Link></li>
            <li><Link href="/services/commercial" className="hover:text-[var(--color-primary-green)] transition-colors">Commercial Grounds</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-sans text-[10px] text-[var(--color-deep-charcoal)]/40 uppercase tracking-widest mb-6">Contact</h4>
          <ul className="space-y-4 font-sans text-xs text-[var(--color-deep-charcoal)]/70 uppercase tracking-wider">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--color-primary-green)] shrink-0 mt-0.5" />
              <span>123 Innovation Drive<br/>Metropolis, NY 10001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[var(--color-primary-green)] shrink-0" />
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[var(--color-primary-green)] shrink-0" />
              <span>hello@greenscape.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-[var(--color-deep-charcoal)]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-[10px] uppercase tracking-widest text-[var(--color-deep-charcoal)]/40">
        <p>&copy; {new Date().getFullYear()} GreenScape Innovations. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-[var(--color-primary-green)] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[var(--color-primary-green)] transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
