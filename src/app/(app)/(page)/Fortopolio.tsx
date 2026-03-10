'use client'

import { motion } from 'framer-motion';
// Jika Anda tidak memiliki komponen ImageWithFallback, Anda bisa gunakan <img> standar
// atau import { ImageWithFallback } from './figma/ImageWithFallback'; 
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Modern Business Website',
    category: 'Corporate',
    image: 'https://images.unsplash.com/photo-1642132652806-8aa09801c2ab?auto=format&fit=crop&q=80&w=1000',
  },
  {
    title: 'Tech Startup Platform',
    category: 'Web Application',
    image: 'https://images.unsplash.com/photo-1702047135360-e549c2e1f7df?auto=format&fit=crop&q=80&w=1000',
  },
  {
    title: 'E-Commerce Store',
    category: 'Online Shop',
    image: 'https://images.unsplash.com/photo-1758522484646-c8694d1784fa?auto=format&fit=crop&q=80&w=1000',
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Our Latest Projects
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We've helped various businesses transform their ideas into high-performance digital solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col h-full rounded-3xl bg-slate-900/40 border border-slate-800/50 hover:border-purple-500/40 transition-all duration-500 overflow-hidden backdrop-blur-sm"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>

                {/* Hover Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                  <div className="bg-white text-slate-950 p-4 rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400 uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm mt-4 leading-relaxed line-clamp-2">
                  High-performance solution tailored for modern digital needs.
                </p>
                
                <div className="mt-auto pt-6 flex items-center text-sm font-medium text-slate-300 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
                  View Case Study <ArrowUpRight className="ml-2 w-4 h-4" />
                </div>
              </div>

              {/* Shine effect on card hover */}
              <div className="absolute -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:animate-[shine_1s_ease-in-out]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}