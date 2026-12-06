import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, PATHWAY_STAGES } from '../data/siteContent';

export default function PathwayStrip() {
  const [active, setActive] = useState(1);
  const current = PATHWAY_STAGES[active];

  return (
    <section
      id="pathway"
      className="bg-[#FAF9F6] border-b border-[#121212] py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono-spec text-xs uppercase tracking-widest text-[#FF5C35] font-semibold">
              // Core Transformation Pathway
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#121212] mt-2">
              From Classroom to Self-Reliance.
            </h2>
          </div>
          <p className="font-bn text-sm sm:text-base font-semibold text-[#121212] bg-[#F2EFE9] px-4 py-2.5 border border-[#121212] max-w-xl">
            “{BRAND_INFO.pathwayBn}”
          </p>
        </div>

        {/* Interactive 4-Step Structural Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#121212] bg-white ink-shadow">
          {PATHWAY_STAGES.map((stage, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left p-5 sm:p-6 transition-colors cursor-pointer relative ${
                  idx !== 3 ? 'border-b lg:border-b-0 border-r border-[#121212]' : ''
                } ${
                  isActive
                    ? 'bg-[#121212] text-[#FAF9F6]'
                    : 'bg-white text-[#121212] hover:bg-[#F2EFE9]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono-spec text-xs font-bold px-2 py-0.5 border ${
                      isActive
                        ? 'bg-[#D4FF33] text-[#121212] border-[#D4FF33]'
                        : 'bg-[#FAF9F6] text-[#121212] border-[#121212]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  {idx < 3 && (
                    <ArrowRight
                      className={`w-4 h-4 ${isActive ? 'text-[#D4FF33]' : 'text-neutral-400'}`}
                    />
                  )}
                </div>
                <div className="font-display font-extrabold text-lg sm:text-xl leading-tight">
                  {stage.title}
                </div>
                <div
                  className={`font-bn text-sm font-semibold mt-1 ${
                    isActive ? 'text-[#D4FF33]' : 'text-[#FF5C35]'
                  }`}
                >
                  {stage.bn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Story Drawer */}
        <div className="mt-5 border border-[#121212] bg-[#D4FF33] p-6 sm:p-8 ink-shadow">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-5">
                <span className="inline-block font-mono-spec text-[11px] uppercase tracking-wider bg-[#121212] text-[#FAF9F6] px-2.5 py-1 mb-3">
                  Stage {current.num} · {current.tag}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] leading-tight">
                  {current.headline}
                </h3>
              </div>
              <div className="md:col-span-7 md:border-l md:border-[#121212] md:pl-8">
                <p className="text-sm sm:text-base text-[#121212]/90 font-medium leading-relaxed">
                  {current.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
