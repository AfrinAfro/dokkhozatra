import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { FEATURES_LIST } from '../data/siteContent';

interface FeaturesEditorialProps {
  onStartLearning: () => void;
}

export default function FeaturesEditorial({ onStartLearning }: FeaturesEditorialProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="features"
      className="py-20 lg:py-28 bg-[#F2EFE9] border-b border-[#121212] scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Editorial Manifesto */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="inline-block font-mono-spec text-xs uppercase tracking-widest text-[#FF5C35] font-bold">
              // Why Choose Dokkhozatra
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#121212] leading-[1.02]">
              Learn Practical Skills.{' '}
              <span className="underline decoration-[#FF5C35] decoration-4 underline-offset-4">
                Build Your Future.
              </span>
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed">
              Experience Bangladesh’s most practical learning ecosystem designed to help students
              gain real-world skills through projects, mentorship, and career-focused education.
            </p>

            {/* Editorial Inline CTA Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#D4FF33] border border-[#121212] ink-shadow space-y-4">
              <span className="font-mono-spec text-[11px] uppercase tracking-wider font-bold text-[#121212]">
                Join Thousands of Future Professionals
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#121212] leading-snug">
                Master practical skills, build a strong portfolio, and unlock exciting career
                opportunities.
              </h3>
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121212] text-[#FAF9F6] font-display font-bold text-sm hover:bg-[#FF5C35] transition-colors cursor-pointer"
              >
                Start Learning
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Expandable Editorial Index (Anti-AI replacement for uniform 3-col cards) */}
          <div className="lg:col-span-7 border-t border-[#121212]">
            {FEATURES_LIST.map((feature, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={feature.num} className="border-b border-[#121212]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`w-full text-left py-6 px-4 sm:px-6 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                      isOpen ? 'bg-white' : 'hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`font-mono-spec text-xs font-bold px-2.5 py-1 border border-[#121212] mt-1 shrink-0 ${
                          isOpen ? 'bg-[#D4FF33] text-[#121212]' : 'bg-[#FAF9F6] text-[#121212]'
                        }`}
                      >
                        {feature.num}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#121212]">
                            {feature.title}
                          </h3>
                          <span className="font-bn text-xs sm:text-sm font-semibold text-[#FF5C35]">
                            {feature.bn}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-neutral-700 mt-1.5">
                          {feature.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border border-[#121212] flex items-center justify-center shrink-0 mt-1 transition-colors ${
                        isOpen ? 'bg-[#121212] text-[#D4FF33]' : 'bg-white text-[#121212]'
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
                        className="overflow-hidden bg-white"
                      >
                        <div className="pl-16 sm:pl-[5.5rem] pr-6 pb-6 text-sm sm:text-base text-neutral-600 leading-relaxed">
                          {feature.expanded}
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
