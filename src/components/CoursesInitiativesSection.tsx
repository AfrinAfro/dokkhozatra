import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { COURSES_AND_INITIATIVES } from '../data/siteContent';
import MediaFrame from './MediaFrame';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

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
      className="py-20 lg:py-28 bg-[#F8F5FC] border-y border-[#7541C8]/10 scroll-mt-20 relative overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Category Filter Pills */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#7541C8] border border-[#7541C8]/15 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Programs & Flagship Initiatives
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
              Built for Action.{' '}
              <span className="text-[#7541C8]">Zero Passive Lectures.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter programs and initiatives"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white border border-[#7541C8]/15 shadow-xs self-start"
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
                      ? 'bg-[#7541C8] text-white shadow-sm'
                      : 'text-[#211536]/70 hover:text-[#7541C8] hover:bg-[#F8F5FC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Responsive Program Cards Grid */}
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
                  transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                  whileHover={{ y: -5 }}
                  className={`${spanClass} group rounded-3xl bg-white border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-[#7541C8]/12 ${
                    isHighlighted
                      ? 'border-[#7541C8] ring-2 ring-[#A982F0]/50'
                      : 'border-[#7541C8]/12'
                  }`}
                >
                  <div>
                    <div className="p-3 pb-0 relative">
                      <MediaFrame
                        media={course.media}
                        aspectClass="aspect-[16/10]"
                        className="rounded-2xl"
                      />
                      <span
                        className={`absolute top-6 left-6 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm ${
                          idx % 2 === 0
                            ? 'bg-[#211536]/90 text-[#FFCB70] backdrop-blur-md'
                            : 'bg-[#7541C8]/90 text-white backdrop-blur-md'
                        }`}
                      >
                        {course.tag}
                      </span>
                      <span className="absolute top-6 right-6 font-bn text-xs font-bold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#211536] shadow-sm">
                        {course.bnTag}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#211536]/60">
                        <span className="font-bold text-[#7541C8] bg-[#E9DCFF]/60 px-2.5 py-0.5 rounded-full">
                          {course.stat}
                        </span>
                        <span>•</span>
                        <span>{course.duration}</span>
                      </div>

                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#211536] leading-snug">
                        {course.title}
                      </h3>

                      <p className="text-sm text-[#211536]/70 leading-relaxed">{course.summary}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {course.outcomes.map((out) => (
                          <span
                            key={out}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F5FC] border border-[#7541C8]/12 text-[11px] font-semibold text-[#211536]"
                          >
                            <Check className="w-3 h-3 text-[#7541C8]" />
                            {out}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-[#7541C8]/10 bg-[#F8F5FC]/60 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#211536]/60 truncate">
                      {course.format}
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={onApply}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-xs shadow-sm hover:shadow-md hover:shadow-[#7541C8]/30 transition-all shrink-0 cursor-pointer"
                    >
                      Apply Now
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.button>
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
