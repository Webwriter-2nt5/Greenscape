import { CTA } from '@/components/CTA';
import Link from 'next/link';

export const metadata = {
  title: 'Blog | GreenScape Innovations',
  description: 'Insights and advice on sustainable landscaping.',
};

const posts = [
  {
    id: 1,
    title: 'The Future of Smart Irrigation: Saving Water and Money',
    category: 'Technology',
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/blog1/800/500',
  },
  {
    id: 2,
    title: 'Native Plants vs. Traditional Lawns: The Ecological Choice',
    category: 'Sustainability',
    date: 'Sep 28, 2023',
    readTime: '7 min read',
    image: 'https://picsum.photos/seed/blog2/800/500',
  },
  {
    id: 3,
    title: 'Designing for the Seasons: A Year-Round Garden Guide',
    category: 'Design',
    date: 'Sep 15, 2023',
    readTime: '6 min read',
    image: 'https://picsum.photos/seed/blog3/800/500',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-20">
      <div className="bg-[var(--color-primary-green)] text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <h1 className="font-sora text-5xl md:text-6xl font-bold mb-6">Our Insights</h1>
          <p className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Expert advice, industry trends, and deep dives into the science of sustainable landscaping.
          </p>
        </div>
      </div>

      <section className="py-24 bg-[var(--color-neutral-cream)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-xl transition-shadow group flex flex-col cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full font-inter text-xs font-semibold text-[var(--color-primary-green)] uppercase tracking-wider">
                    {post.category}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-inter mb-4">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-sora text-xl font-bold text-[var(--color-deep-charcoal)] mb-4 group-hover:text-[var(--color-primary-green)] transition-colors">
                    {post.title}
                  </h3>
                  <div className="mt-auto">
                    <span className="inline-flex items-center gap-2 font-inter text-sm font-semibold text-[var(--color-primary-green)]">
                      Read Article
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      <CTA />
    </div>
  );
}
