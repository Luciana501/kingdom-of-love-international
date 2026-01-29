'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { BookOpen, Laptop, Users, Trophy, ChevronRight } from 'lucide-react';

const phases = [
  {
    phase: 'Phase 1',
    title: 'Digital Literacy Foundation',
    icon: BookOpen,
    description: 'Building the foundational skills for digital independence and sovereignty.',
    milestones: [
      'Basic computer and smartphone literacy',
      'Internet navigation and safety',
      'Digital communication tools',
      'Understanding online security',
    ],
    color: '#1D546D',
  },
  {
    phase: 'Phase 2',
    title: 'Economic Empowerment',
    icon: Laptop,
    description: 'Teaching practical skills for sustainable income and financial independence.',
    milestones: [
      'E-commerce and digital marketplaces',
      'Online banking and financial tools',
      'Digital entrepreneurship basics',
      'Building an online presence',
    ],
    color: '#5F9598',
  },
  {
    phase: 'Phase 3',
    title: 'Community Leadership',
    icon: Users,
    description: 'Developing leaders who can empower and educate their own communities.',
    milestones: [
      'Training-the-trainer programs',
      'Community organizing skills',
      'Resource management',
      'Peer-to-peer education',
    ],
    color: '#1D546D',
  },
  {
    phase: 'Phase 4',
    title: 'Sovereign Independence',
    icon: Trophy,
    description: 'Achieving complete digital and economic sovereignty for sustainable futures.',
    milestones: [
      'Self-sustaining community networks',
      'Independent economic systems',
      'Knowledge transfer mastery',
      'Generational impact',
    ],
    color: '#5F9598',
  },
];

export function EducationRoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      id="education"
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
            The Path to Sovereignty
          </h2>
          <p className="text-xl md:text-2xl text-[#1D546D]/70 max-w-3xl mx-auto leading-relaxed">
            A structured journey from digital literacy to complete economic independence
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1D546D] via-[#5F9598] to-[#1D546D]" />

          <div className="space-y-16">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${
                  index % 2 === 0 ? 'md:pr-[52%]' : 'md:pl-[52%]'
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-8 md:left-1/2 top-8 w-4 h-4 -ml-2 rounded-full border-4 border-[#F3F4F4] z-10"
                  style={{ backgroundColor: phase.color }}
                />

                <motion.div
                  className="relative bg-white border-2 rounded-2xl p-8 ml-20 md:ml-0 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  style={{ borderColor: phase.color }}
                  onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${phase.color}15` }}
                      >
                        <phase.icon className="w-8 h-8" style={{ color: phase.color }} strokeWidth={2} />
                      </div>
                      <div>
                        <div className="font-mono text-sm font-semibold mb-1" style={{ color: phase.color }}>
                          {phase.phase}
                        </div>
                        <h3 className="font-display text-3xl font-bold text-[#1D546D]">
                          {phase.title}
                        </h3>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedPhase === index ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight className="w-6 h-6 text-[#1D546D]/50" />
                    </motion.div>
                  </div>

                  <p className="text-lg text-[#1D546D]/70 mb-6 leading-relaxed">
                    {phase.description}
                  </p>

                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedPhase === index ? 'auto' : 0,
                      opacity: expandedPhase === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 border-t-2" style={{ borderColor: `${phase.color}20` }}>
                      <h4 className="font-semibold text-[#1D546D] mb-4">Key Milestones:</h4>
                      <ul className="space-y-3">
                        {phase.milestones.map((milestone, mIndex) => (
                          <motion.li
                            key={mIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={expandedPhase === index ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.3, delay: mIndex * 0.1 }}
                            className="flex items-start"
                          >
                            <span
                              className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                              style={{ backgroundColor: phase.color }}
                            />
                            <span className="text-[#1D546D]/80">{milestone}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center bg-gradient-to-br from-[#1D546D] to-[#5F9598] rounded-2xl p-12"
        >
          <h3 className="font-display text-3xl md:text-4xl font-bold text-[#F3F4F4] mb-4">
            Ready to Begin Your Journey?
          </h3>
          <p className="text-xl text-[#F3F4F4]/90 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens building their path to digital sovereignty and economic independence.
          </p>
          <motion.button
            className="bg-[#F3F4F4] text-[#1D546D] px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Education
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
