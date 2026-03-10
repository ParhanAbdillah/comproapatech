'use client'

import { motion } from 'framer-motion';
import { Code, FileText, ShoppingCart, Layout, Wrench, Boxes, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Website Development',
    description: 'Custom web solutions built with modern technologies for optimal performance and speed.',
    color: 'from-purple-500 to-blue-500'
  },
  {
    icon: FileText,
    title: 'Company Profile',
    description: 'Professional corporate websites that showcase your brand story and values elegantly.',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    description: 'Powerful online stores with secure payment integration and seamless inventory management.',
  },
  {
    icon: Layout,
    title: 'Landing Page',
    description: 'High-converting landing pages designed to capture leads and drive your sales growth.',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    description: 'Ongoing support and performance monitoring to keep your website running at its peak.',
  },
  {
    icon: Boxes,
    title: 'Custom Web Apps',
    description: 'Tailored web applications designed to solve your specific and unique business challenges.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Our Expertise
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We offer a wide range of web development services to help your business thrive in the digital landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="relative h-full p-8 rounded-3xl bg-slate-900/40 border border-slate-800 hover:border-purple-500/50 transition-all duration-500 overflow-hidden backdrop-blur-xl">
                {/* Background Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 mb-6 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-blue-500 transition-all duration-500 shadow-xl group-hover:shadow-purple-500/20">
                    <service.icon className="w-7 h-7 text-purple-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{service.title}</h3>
                    <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>
                  
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                </div>

                {/* Subtle Bottom Border Light */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-purple-500/50 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}