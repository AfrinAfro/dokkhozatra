import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Minus } from 'lucide-react';
import { SEVEN_PILLARS } from '../data/siteContent';

interface FeaturesEditorialProps {
  onStartLearning: () => void;
}

export default function FeaturesEditorial({ onStartLearning }: FeaturesEditorialProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="features"
      className="py-20 lg:py-28 bg-[#FAF9F6] bg-editorial-grid border-b border-black/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Editorial Manifesto + Lime CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <span className="inline-block font-mono-spec text-xs uppercase tracking-widest text-[#FF5E3A] font-semibold mb-3">
                // Why Choose Dokkhozatra · 7 Pillars
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#121212] leading-[1.03]">
                Learn Practical Skills.{' '}
                <span className="inline-block bg-[#CCFF00] px-2 rounded-lg">
                  Build Your Future.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-4">
                Experience Bangladesh’s most practical learning ecosystem—7 interconnected pillars
                helping students gain real-world skills through projects, mentorship, and
                career-focused education.
              </p>
            </div>

            {/* Tactile Dark + Lime CTA Card */}
            <div className="rounded-[26px] bg-[#121212] text-[#FAF9F6] p-7 border border-white/10 shadow-xl space-y-4 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#CCFF00]/20 blur-2xl"
              />
              <span className="relative z-10 inline-block font-mono-spec text-[11px] uppercase tracking-wider text-[#CCFF00]">
                Join Thousands of Future Professionals
              </span>
              <h3 className="relative z-10 font-display font-bold text-xl sm:text-2xl leading-snug">
                Master practical skills, build a strong portfolio, and unlock real career
                opportunities.
              </h3>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="relative z-10 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#CCFF00] text-[#121212] font-display font-bold text-sm hover:bg-white transition-colors cursor-pointer"
              >
                Start Learning
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Right Interactive Numbered Editorial Index (7 Core Pillars) */}
          <div className="lg:col-span-7 space-y-3">
            {SEVEN_PILLARS.map((pillar, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-black/20 shadow-[0_18px_40px_-18px_rgba(18,18,18,0.16)]'
                      : 'bg-white/70 border-black/10 hover:bg-white hover:border-black/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer relative"
                  >
                    {/* Subtle Left Accent Bar */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-300"
                      style={{
                        backgroundColor: pillar.accentColor,
                        opacity: isOpen ? 1 : 0,
                      }}
                    />

                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`font-mono-spec text-xs font-bold px-2.5 py-1 rounded-lg border mt-0.5 shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#121212] text-[#CCFF00] border-[#121212]'
                            : 'bg-[#FAF9F6] text-neutral-500 border-black/10'
                        }`}
                      >
                        {pillar.num}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#121212]">
                            {pillar.title}
                          </h3>
                          <span className="font-bn text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F1EA] text-neutral-700 border border-black/8">
                            {pillar.bn}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 mt-1">{pillar.summary}</p>
                      </div>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-[#121212] text-[#CCFF00] border-[#121212]'
                          : 'bg-[#FAF9F6] text-neutral-600 border-black/10'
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
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 sm:pl-[4.75rem] space-y-4">
                          <p className="text-sm text-neutral-700 leading-relaxed">
                            {pillar.detail}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pillar.highlights.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF9F6] border border-black/10 text-[#121212]"
                              >
                                <Check className="w-3.5 h-3.5 text-[#FF5E3A]" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
