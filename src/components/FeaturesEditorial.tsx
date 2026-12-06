import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpenCheck,
  Cpu,
  BriefcaseBusiness,
  Lightbulb,
  Building2,
  HeartHandshake,
  GraduationCap,
  Check,
  Plus,
  Minus,
} from 'lucide-react';
import { SEVEN_PILLARS } from '../data/siteContent';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

interface FeaturesEditorialProps {
  onStartLearning: () => void;
}

const PILLAR_ICONS = [
  BookOpenCheck,
  Cpu,
  BriefcaseBusiness,
  Lightbulb,
  Building2,
  HeartHandshake,
  GraduationCap,
];

export default function FeaturesEditorial({ onStartLearning }: FeaturesEditorialProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="features" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Manifesto + Deep Purple CTA */}
          <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E9DCFF]/75 text-[#7541C8] text-xs font-bold uppercase tracking-wider mb-3">
                Why Choose Dokkhozatra · 7 Pillars
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
                Learn Practical Skills.{' '}
                <span className="text-[#7541C8]">Build Your Future.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#211536]/70 leading-relaxed mt-4">
                Experience Bangladesh’s most practical learning ecosystem—seven interconnected
                pillars helping students gain real-world skills through projects, mentorship, and
                career-focused education.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#211536] via-[#2D1A4F] to-[#462583] text-white p-7 shadow-xl shadow-[#211536]/15 space-y-4 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#A982F0]/25 blur-2xl"
              />
              <span className="relative z-10 inline-block text-xs font-bold uppercase tracking-wider text-[#FFCB70]">
                Join Thousands of Future Professionals
              </span>
              <h3 className="relative z-10 font-display font-bold text-xl sm:text-2xl leading-snug">
                Master practical skills, build a strong portfolio, and unlock exciting career
                opportunities.
              </h3>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#211536] font-display font-bold text-sm hover:bg-[#FFCB70] transition-colors cursor-pointer"
              >
                Start Learning
                <ArrowUpRight className="w-4 h-4 text-[#7541C8]" />
              </motion.button>
            </div>
          </ScrollReveal>

          {/* Right Interactive 7-Pillar Showcase */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#7541C8]/12 shadow-sm divide-y divide-[#7541C8]/10 overflow-hidden">
            {SEVEN_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={pillar.num}
                  className={`relative transition-colors duration-200 ${
                    isOpen ? 'bg-[#F8F5FC]/85' : 'bg-white hover:bg-[#F8F5FC]/45'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-[#7541C8] to-[#8B5CF6] transition-opacity duration-300 ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-6 py-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                          isOpen
                            ? 'bg-gradient-to-br from-[#7541C8] to-[#8B5CF6] text-white shadow-md shadow-[#7541C8]/25'
                            : 'bg-[#E9DCFF]/60 text-[#7541C8]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-spec text-[11px] font-bold text-[#7541C8]/70">
                            {pillar.num}
                          </span>
                          <h3 className="font-display font-bold text-lg text-[#211536]">
                            {pillar.title}
                          </h3>
                          <span className="font-bn text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E9DCFF]/60 text-[#7541C8]">
                            {pillar.bn}
                          </span>
                        </div>
                        <p className="text-sm text-[#211536]/65 mt-1">{pillar.summary}</p>
                      </div>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-[#7541C8] text-white border-[#7541C8]'
                          : 'bg-white text-[#7541C8] border-[#7541C8]/20'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-0 sm:pl-[4.75rem] space-y-3.5">
                          <p className="text-sm text-[#211536]/75 leading-relaxed">
                            {pillar.detail}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pillar.highlights.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#7541C8]/15 text-[#211536]"
                              >
                                <Check className="w-3.5 h-3.5 text-[#7541C8]" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
