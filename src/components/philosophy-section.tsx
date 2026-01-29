'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Fish, Wrench, ArrowRight } from 'lucide-react';

export function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 bg-[#F3F4F4]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-[#1D546D] mb-6">
            Rod & Fish
          </h2>
          <p className="text-xl md:text-2xl text-[#1D546D]/70 max-w-3xl mx-auto">
            The difference between temporary relief and permanent transformation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Past - The Fish */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#5F9598]/10 rounded-full blur-3xl" />
            <div className="relative bg-white border-2 border-[#5F9598]/20 rounded-2xl p-10 hover:border-[#5F9598]/50 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 bg-[#5F9598]/10 rounded-full flex items-center justify-center">
                  <Fish className="w-8 h-8 text-[#5F9598]" strokeWidth={2} />
                </div>
                <span className="font-mono text-sm text-[#1D546D]/50 font-semibold">
                  THE PAST
                </span>
              </div>
              
              <h3 className="font-display text-4xl font-bold text-[#1D546D] mb-6">
                Giving a Fish
              </h3>
              
              <p className="text-lg text-[#1D546D]/80 leading-relaxed mb-6">
                Traditional charity provides immediate relief but creates dependency. It solves today's hunger but leaves 
                tomorrow's challenges untouched.
              </p>

              <ul className="space-y-4">
                {[
                  'Temporary solution',
                  'Creates dependency',
                  'No skill development',
                  'Limited long-term impact',
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-[#1D546D]/70">
                    <span className="w-2 h-2 bg-[#5F9598]/50 rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Future - The Rod */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#1D546D]/10 rounded-full blur-3xl" />
            <div className="relative bg-gradient-to-br from-[#1D546D] to-[#1D546D]/90 border-2 border-[#5F9598] rounded-2xl p-10 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 bg-[#5F9598] rounded-full flex items-center justify-center">
                  <Wrench className="w-8 h-8 text-[#F3F4F4]" strokeWidth={2} />
                </div>
                <span className="font-mono text-sm text-[#5F9598] font-semibold">
                  THE FUTURE
                </span>
              </div>
              
              <h3 className="font-display text-4xl font-bold text-[#F3F4F4] mb-6">
                Building a Rod
              </h3>
              
              <p className="text-lg text-[#F3F4F4]/90 leading-relaxed mb-6">
                Our mission is to provide tools, knowledge, and sovereignty. We teach communities to build their own 
                sustainable futures through education and empowerment.
              </p>

              <ul className="space-y-4">
                {[
                  'Sustainable independence',
                  'Builds self-reliance',
                  'Develops crucial skills',
                  'Generational transformation',
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-[#F3F4F4]/90 font-medium">
                    <span className="w-2 h-2 bg-[#5F9598] rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>

              <motion.div
                className="mt-8 pt-8 border-t border-[#5F9598]/30 flex items-center text-[#5F9598] font-semibold"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                This is our path forward
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
