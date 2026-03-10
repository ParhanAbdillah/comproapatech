'use client'

import { motion } from 'framer-motion';
import { MessageSquare, Palette, Code, TestTube, Rocket } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Consultation',
    description: 'We discuss your goals, requirements, and vision for the project.',
    color: 'from-purple-600 to-blue-500'
  },
  {
    icon: Palette,
    number: '02',
    title: 'Design',
    description: 'Our designers create beautiful mockups and prototypes for your approval.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Code,
    number: '03',
    title: 'Development',
    description: 'Expert developers bring the design to life with clean, efficient code.',
    color: 'from-cyan-500 to-purple-500'
  },
  {
    icon: TestTube,
    number: '04',
    title: 'Testing',
    description: 'Rigorous testing ensures everything works perfectly across all devices.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Rocket,
    number: '05',
    title: 'Launch',
    description: 'Your website goes live and we provide ongoing support and maintenance.',
    color: 'from-pink-500 to-purple-600'
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Our Development Process
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A streamlined, transparent approach designed to turn your complex ideas into high-performance digital realities.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line (Layar Besar) */}
          <div className="absolute top-12 left-0 right-0 h-[2px] bg-slate-800 hidden lg:block overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              whileInView={{ x: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-full h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon circle */}
                  <div className="relative mb-8">
                    {/* Outer Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                    
                    {/* Main Circle */}
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`relative w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-purple-500/50 transition-all duration-300 shadow-2xl overflow-hidden`}
                    >
                      {/* Suble Interior Gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                      
                      <step.icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                      
                      {/* Step number badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shadow-lg">
                        <span className="text-[10px] font-black text-purple-400">{step.number}</span>
                      </div>
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed px-4 group-hover:text-slate-400 transition-colors">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for Mobile/Tablet */}
                {index !== steps.length - 1 && (
                   <div className="lg:hidden flex justify-center mt-8">
                      <div className="w-px h-8 bg-gradient-to-b from-purple-500/50 to-transparent"></div>
                   </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}