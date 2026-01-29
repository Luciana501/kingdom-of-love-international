'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HeroSection() {
  const titleWords = ['Kingdom', 'of', 'Love', 'International'];
  const subtitle = 'No One Left Behind';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F3F4F4]">
      {/* Wavy Background */}
      <div className="absolute inset-0 opacity-30">
        <WavyBackground />
      </div>

      {/* Vertical Accent Lines */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-[#5F9598] opacity-20" />
      <div className="absolute right-12 top-0 bottom-0 w-px bg-[#5F9598] opacity-20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div className="flex flex-wrap justify-center gap-4 mb-6">
            {titleWords.map((word, index) => (
              <motion.h1
                key={index}
                className="font-display text-6xl md:text-8xl lg:text-9xl font-black text-[#1D546D]"
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: 'easeOut',
                }}
              >
                {word}
              </motion.h1>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="relative inline-block"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-[#5F9598] mb-8">
              {subtitle}
            </h2>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#5F9598] opacity-40" />
          </motion.div>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-[#1D546D]/80 max-w-4xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          A global community of <span className="font-mono font-semibold text-[#1D546D]">250,000+ citizens</span> united
          in empowerment, education, and sovereign independence for underserved communities worldwide.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <Button
            asChild
            size="lg"
            className="bg-[#1D546D] hover:bg-[#1D546D]/90 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <Link href="#education">Explore Our Mission</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-[#5F9598] text-[#1D546D] hover:bg-[#5F9598] hover:text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            <Link href="#community">Join the Kingdom</Link>
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-[#5F9598] rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-2 bg-[#5F9598] rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function WavyBackground() {
  return (
    <svg
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      viewBox="0 0 1440 800"
    >
      <motion.path
        d="M0,160 C320,300,420,100,740,200 C1060,300,1120,150,1440,200 L1440,800 L0,800 Z"
        fill="#5F9598"
        opacity="0.1"
        initial={{ d: 'M0,160 C320,300,420,100,740,200 C1060,300,1120,150,1440,200 L1440,800 L0,800 Z' }}
        animate={{
          d: [
            'M0,160 C320,300,420,100,740,200 C1060,300,1120,150,1440,200 L1440,800 L0,800 Z',
            'M0,200 C320,100,420,300,740,150 C1060,100,1120,250,1440,180 L1440,800 L0,800 Z',
            'M0,160 C320,300,420,100,740,200 C1060,300,1120,150,1440,200 L1440,800 L0,800 Z',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M0,320 C360,450,420,350,740,400 C1060,450,1160,350,1440,400 L1440,800 L0,800 Z"
        fill="#1D546D"
        opacity="0.05"
        initial={{ d: 'M0,320 C360,450,420,350,740,400 C1060,450,1160,350,1440,400 L1440,800 L0,800 Z' }}
        animate={{
          d: [
            'M0,320 C360,450,420,350,740,400 C1060,450,1160,350,1440,400 L1440,800 L0,800 Z',
            'M0,380 C360,350,420,480,740,380 C1060,350,1160,450,1440,380 L1440,800 L0,800 Z',
            'M0,320 C360,450,420,350,740,400 C1060,450,1160,350,1440,400 L1440,800 L0,800 Z',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}
