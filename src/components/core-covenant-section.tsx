'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function CoreCovenantSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 bg-[#1D546D] overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-[#F3F4F4] mb-6">
            The Core Covenant
          </h2>
          <div className="w-24 h-1 bg-[#5F9598] mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <blockquote className="relative border-l-4 border-[#5F9598] pl-8 py-6 mb-12">
            <p className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-[#F3F4F4] leading-relaxed mb-8">
              "We are not here to provide relief. We are here to provide tools, knowledge, and sovereignty."
            </p>
            <p className="text-xl md:text-2xl text-[#F3F4F4]/90 leading-relaxed">
              This is the foundation of Kingdom of Love International. We don't hand out fish—we teach how to build rods, 
              navigate waters, and create sustainable futures.
            </p>
          </blockquote>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                title: 'Empowerment',
                description: 'Building digital literacy and economic independence from the ground up.',
              },
              {
                title: 'Education',
                description: 'Providing knowledge, skills, and tools for sustainable growth and sovereignty.',
              },
              {
                title: 'No One Left Behind',
                description: 'A commitment to reach every farmer, fisherman, and family seeking a better future.',
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                className="bg-[#F3F4F4]/5 backdrop-blur-sm border border-[#5F9598]/30 p-8 rounded-lg hover:border-[#5F9598] transition-all duration-300 hover:scale-105"
              >
                <h3 className="font-display text-2xl font-bold text-[#5F9598] mb-4">
                  {principle.title}
                </h3>
                <p className="text-[#F3F4F4]/80 text-lg leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
