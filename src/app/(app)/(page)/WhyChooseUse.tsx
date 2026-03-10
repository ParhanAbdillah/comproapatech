'use client'

import { motion } from 'framer-motion';
import { Palette, Zap, Smartphone, Search, Shield, Headphones } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: 'Modern UI/UX Design',
    description: 'Beautiful, intuitive interfaces crafted to engage and delight your users.',
  },
  {
    icon: Zap,
    title: 'Fast & Optimized',
    description: 'Lightning-fast performance that keeps users engaged and lowers bounce rates.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'A seamless, pixel-perfect experience across all devices and screen sizes.',
  },
  {
    icon: Search,
    title: 'SEO Friendly',
    description: 'Built with search engine visibility in mind to help your business be found.',
  },
  {
    icon: Shield,
    title: 'Secure & Scalable',
    description: 'Robust security architecture designed to grow alongside your business.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated professional support whenever you need assistance or updates.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent leading-tight">
            Why Choose APE TECH
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We combine technical excellence with creative innovation to deliver 
            outstanding digital results that matter.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-full"
            >
              {/* Glow Behind Icon (Hover) */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-purple-500/0 group-hover:bg-purple-500/10 rounded-full blur-2xl transition-all duration-500"></div>

              <div className="h-full text-center p-8 rounded-[2.5rem] bg-slate-900/30 border border-slate-800/50 hover:border-purple-500/30 transition-all duration-500 backdrop-blur-xl relative z-10 overflow-hidden flex flex-col items-center">
                
                {/* Icon Container */}
                <div className="mb-8 relative">
                  <div className="w-20 h-20 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-purple-500/50 group-hover:rotate-[10deg] transition-all duration-500 shadow-2xl">
                    <feature.icon className="w-9 h-9 text-purple-400 group-hover:text-purple-300 transition-colors" />
                  </div>
                  {/* Subtle accent dot */}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-blue-500/20 border border-blue-500/50 blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>

                {/* Card Shine Effect */}
                <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[25deg] group-hover:left-[100%] transition-all duration-1000 ease-in-out"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}