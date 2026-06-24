import type {Metadata} from 'next';
import {Sora, Inter, Playfair_Display} from 'next/font/google';
import './globals.css';
import {Navbar} from '@/components/Navbar';
import {Footer} from '@/components/Footer';
import {ScrollBackground} from '@/components/ScrollBackground';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'GreenScape Innovations | Luxury Sustainable Landscaping',
  description: 'Nature Perfected, Sustainably Engineered. Luxury residential and commercial landscaping company specializing in sustainable design.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans bg-[var(--color-neutral-cream)] text-[var(--color-deep-charcoal)] antialiased min-h-screen flex flex-col relative" suppressHydrationWarning>
        <ScrollBackground />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

