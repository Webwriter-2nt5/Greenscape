'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    client: 'Eleanor M.',
    role: 'Homeowner, The Hamptons',
    content: 'GreenScape completely revolutionized our property. Their AI visualizer helped us see the potential, and the final result exceeded our wildest expectations. The smart irrigation system alone has saved us thousands.',
    rating: 5,
  },
  {
    id: 2,
    client: 'David R.',
    role: 'Property Manager, Apex Commercial',
    content: 'Professional, sustainable, and visionary. We hired them for our corporate plaza and the employee feedback has been incredible. They understand how to blend nature into modern architecture seamlessly.',
    rating: 5,
  },
  {
    id: 3,
    client: 'Sophia L.',
    role: 'Homeowner, Westchester',
    content: 'I was hesitant about native restoration, but the team educated me throughout the process. Now, my garden is a vibrant, low-maintenance sanctuary that attracts local wildlife. Truly life-changing.',
    rating: 5,
  },
];

export function Testimonials() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif italic text-4xl md:text-5xl font-bold text-[var(--color-deep-charcoal)] mb-6">
            Client Experiences
          </h2>
          <p className="font-sans text-lg text-[var(--color-deep-charcoal)]/70 max-w-2xl mx-auto">
            Don't just take our word for it. Hear from those who have experienced the GreenScape transformation.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[var(--color-neutral-cream)] p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-[var(--color-primary-green)]/10" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--color-accent-gold)] text-[var(--color-accent-gold)]" />
                ))}
              </div>
              
              <p className="font-serif text-lg text-[var(--color-deep-charcoal)]/80 italic leading-relaxed mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[var(--color-primary-green)]/30 bg-transparent flex items-center justify-center font-sans font-bold text-[var(--color-primary-green)]">
                  {testimonial.client.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[var(--color-deep-charcoal)]">{testimonial.client}</h4>
                  <p className="font-sans text-[10px] uppercase tracking-widest font-bold text-[var(--color-deep-charcoal)]/40 mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
