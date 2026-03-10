'use client'

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc.',
    content: 'APE TECH INNOVATION transformed our online presence. The website they built is not only beautiful but also drives real business results.',
    rating: 5,
    initials: 'SJ'
  },
  {
    name: 'Michael Chen',
    role: 'Founder, EcoShop',
    content: 'Outstanding work! Our e-commerce platform exceeded all expectations. Sales increased by 200% in the first quarter.',
    rating: 5,
    initials: 'MC'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director, BrandWave',
    content: 'Professional, responsive, and incredibly talented. They took our vision and made it even better than we imagined.',
    rating: 5,
    initials: 'ER'
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Voices of Success
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We take pride in delivering excellence. Here is what our partners have to say about their digital journey with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full p-8 rounded-3xl bg-slate-900/40 border border-slate-800/50 hover:border-purple-500/30 transition-all duration-500 backdrop-blur-xl flex flex-col">
                
                {/* Floating Quote Icon */}
                <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-purple-400 rotate-180" />
                </div>

                {/* Stars with glow */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                  ))}
                </div>

                <p className="text-slate-300 mb-8 leading-relaxed italic flex-grow">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-slate-800/50">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-purple-300 transition-colors">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}