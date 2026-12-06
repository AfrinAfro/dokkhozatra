import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { COURSES_AND_INITIATIVES } from '../data/siteContent';
import MediaFrame from './MediaFrame';

interface CoursesInitiativesSectionProps {
  onApply: () => void;
  highlightedCourseId?: string | null;
}

const CATEGORIES = ['All', 'Flagship', 'Youth Movement', 'Core Track', 'Career'] as const;

export default function CoursesInitiativesSection({
  onApply,
  highlightedCourseId,
}: CoursesInitiativesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    if (highlightedCourseId) {
      const found = COURSES_AND_INITIATIVES.find((c) => c.id === highlightedCourseId);
      if (found) setActiveCategory(found.category);
    }
  }, [highlightedCourseId]);

  const filtered =
    activeCategory === 'All'
      ? COURSES_AND_INITIATIVES
      : COURSES_AND_INITIATIVES.filter((c) => c.category === activeCategory);

  return (
    <section
      id="courses"
      className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-black/10 scroll-mt-20 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#CCFF00]/20 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono-spec text-xs uppercase tracking-widest text-[#FF5E3A] font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Flagship Initiatives & Programs
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#121212] leading-[1.03]">
              Built for Action.{' '}
              <span className="text-neutral-400">Zero Passive Lectures.</span>
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter programs and initiatives"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white border border-black/10 shadow-xs self-start"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-display font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#121212] text-[#CCFF00] shadow-xs'
                      : 'text-neutral-600 hover:text-[#121212] hover:bg-black/[0.04]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Asymmetric Editorial Showcase Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((course, idx) => {
              const spanClass =
                filtered.length === 1
                  ? 'md:col-span-12'
                  : idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                      ? 'md:col-span-5'
                      : idx === 2
                        ? 'md:col-span-5'
                        : 'md:col-span-7';

              const isHighlighted = highlightedCourseId === course.id;

              return (
                <motion.article
                  layout
                  key={course.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className={`${spanClass} group rounded-[28px] bg-white border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-[0_12px_36px_-18px_rgba(18,18,18,0.14)] hover:shadow-[0_24px_60px_-20px_rgba(18,18,18,0.22)] ${
                    isHighlighted ? 'border-[#121212] ring-2 ring-[#CCFF00]' : 'border-black/10'
                  }`}
                >
                  <div>
                    {/* Editorial Photo Frame with Tilted Sticker Tags */}
                    <div className="p-3 pb-0 relative">
                      <MediaFrame
                        media={course.media}
                        aspectClass="aspect-[16/10]"
                        className="rounded-[20px]"
                      />
                      {/* Tilted Sticker Tag */}
                      <span
                        className={`absolute top-6 left-6 px-3 py-1 rounded-full font-mono-spec text-[11px] font-bold border border-black/15 shadow-sm transition-transform duration-300 group-hover:rotate-0 ${
                          idx % 2 === 0
                            ? 'bg-[#CCFF00] text-[#121212] -rotate-2'
                            : 'bg-[#FF5E3A] text-white rotate-2'
                        }`}
                      >
                        {course.tag}
                      </span>
                      <span className="absolute top-6 right-6 font-bn text-xs font-bold px-3 py-1 rounded-full bg-[#121212]/85 backdrop-blur-md text-white border border-white/15">
                        {course.bnTag}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-spec text-neutral-500">
                        <span className="font-semibold text-[#121212] bg-[#F4F1EA] px-2.5 py-0.5 rounded-full">
                          {course.stat}
                        </span>
                        <span>•</span>
                        <span>{course.duration}</span>
                      </div>

                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#121212] leading-snug">
                        {course.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed">{course.summary}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {course.outcomes.map((out) => (
                          <span
                            key={out}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-black/8 text-[11px] font-semibold text-neutral-700"
                          >
                            <Check className="w-3 h-3 text-[#FF5E3A]" />
                            {out}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Bar */}
                  <div className="px-6 sm:px-7 py-4 border-t border-black/8 bg-[#FAF9F6]/60 flex items-center justify-between gap-3">
                    <span className="font-mono-spec text-[11px] text-neutral-500 truncate">
                      {course.format}
                    </span>
                    <button
                      type="button"
                      onClick={onApply}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-xs hover:bg-[#CCFF00] hover:text-[#121212] border border-[#121212] transition-colors shrink-0 cursor-pointer"
                    >
                      Apply
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
