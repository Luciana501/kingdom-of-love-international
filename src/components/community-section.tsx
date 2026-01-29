'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Users, Globe, Heart, Zap } from 'lucide-react';

export function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    const duration = 2000;
    const targetCount = 250000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(targetCount * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(targetCount);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView]);

  return (
    <section
      ref={ref}
      id="community"
      className="relative py-24 lg:py-32 bg-gradient-to-br from-[#5F9598] to-[#1D546D] overflow-hidden"
    >
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 border-2 border-white rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 border-2 border-white rounded-full"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-block mb-8"
          >
            <div className="font-display text-8xl md:text-9xl lg:text-[12rem] font-black text-[#F3F4F4] leading-none">
              <span className="font-mono">{count.toLocaleString()}</span>
              <span className="text-6xl md:text-7xl lg:text-8xl align-top">+</span>
            </div>
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F3F4F4] mb-6">
            Citizens Strong
          </h2>
          <p className="text-xl md:text-2xl text-[#F3F4F4]/90 max-w-3xl mx-auto leading-relaxed">
            A global movement united by purpose, empowerment, and the promise that no one is left behind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Users,
              number: '50+',
              label: 'Countries Reached',
              description: 'Communities across continents',
            },
            {
              icon: Globe,
              number: '1,000+',
              label: 'Villages Empowered',
              description: 'From farmers to families',
            },
            {
              icon: Heart,
              number: '100%',
              label: 'Commitment',
              description: 'No one left behind',
            },
            {
              icon: Zap,
              number: '24/7',
              label: 'Support',
              description: 'Always here for you',
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              className="bg-[#F3F4F4]/10 backdrop-blur-sm border border-[#F3F4F4]/20 rounded-2xl p-8 hover:bg-[#F3F4F4]/15 hover:border-[#F3F4F4]/40 transition-all duration-300 hover:scale-105"
            >
              <div className="w-14 h-14 bg-[#F3F4F4] rounded-full flex items-center justify-center mb-6">
                <stat.icon className="w-7 h-7 text-[#1D546D]" strokeWidth={2} />
              </div>
              <div className="font-display text-4xl font-bold text-[#F3F4F4] mb-2">
                {stat.number}
              </div>
              <div className="font-semibold text-lg text-[#F3F4F4] mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-[#F3F4F4]/70">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <blockquote className="max-w-4xl mx-auto">
            <p className="text-2xl md:text-3xl font-display font-bold text-[#F3F4F4] leading-relaxed italic">
              "We are not building a charity. We are building a kingdom—a digital sanctuary where sovereignty, 
              education, and empowerment are not privileges, but birthright."
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
