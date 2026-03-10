'use client'

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
// Pastikan path ini benar, jika error gunakan: import { Button } from './button' (jika satu folder)
import { Button } from '@/components/ui/button'; 

export function CTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="p-12 rounded-3xl bg-gradient-to-br from-purple-900/30 via-slate-900/50 to-blue-900/30 border border-purple-500/30 backdrop-blur-sm text-center">
            
            <div className="absolute top-6 right-6">
              <Sparkles className="w-8 h-8 text-purple-400/50" />
            </div>
            <div className="absolute bottom-6 left-6">
              <Sparkles className="w-6 h-6 text-blue-400/50" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-purple-100 to-blue-100 bg-clip-text text-transparent">
                Ready to Build Your Website?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's bring your vision to life with a stunning, high-performance website that drives results.
              </p>
              
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white px-10 py-7 text-lg rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all border-none"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}