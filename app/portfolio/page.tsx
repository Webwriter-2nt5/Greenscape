import { CTA } from '@/components/CTA';
import Image from 'next/image';

export const metadata = {
  title: 'Portfolio | GreenScape Innovations',
  description: 'Explore our portfolio of award-winning sustainable landscape designs.',
};

const allProjects = [
  { id: 1, title: 'Modern Oasis', category: 'Design', image: 'https://picsum.photos/seed/p1/800/800' },
  { id: 2, title: 'Corporate Plaza', category: 'Commercial', image: 'https://picsum.photos/seed/p2/800/1000' },
  { id: 3, title: 'Zen Retreat', category: 'Design', image: 'https://picsum.photos/seed/p3/1000/800' },
  { id: 4, title: 'Eco Rooftop', category: 'Commercial', image: 'https://picsum.photos/seed/p4/800/800' },
  { id: 5, title: 'Native Meadow', category: 'Restoration', image: 'https://picsum.photos/seed/p5/1000/1000' },
  { id: 6, title: 'Hamptons Estate', category: 'Maintenance', image: 'https://picsum.photos/seed/p6/800/1200' },
];

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      <div className="bg-[var(--color-primary-green)] text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <h1 className="font-sora text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
          <p className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            A curated selection of our finest sustainable landscaping projects.
          </p>
        </div>
      </div>

      <section className="py-24 bg-[var(--color-neutral-cream)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Simple Masonry-like Grid using CSS Columns */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {allProjects.map((project) => (
              <div key={project.id} className="break-inside-avoid relative group overflow-hidden rounded-2xl cursor-pointer">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="font-inter text-sm font-medium text-[var(--color-accent-gold)] uppercase tracking-wider mb-1 block">
                    {project.category}
                  </span>
                  <h3 className="font-sora text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <CTA />
    </div>
  );
}
