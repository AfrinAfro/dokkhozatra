import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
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
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    activeCategory === 'All'
      ? COURSES_AND_INITIATIVES
      : COURSES_AND_INITIATIVES.filter((c) => c.category === activeCategory);

  useEffect(() => {
    if (highlightedCourseId) {
      const idx = COURSES_AND_INITIATIVES.findIndex((c) => c.id === highlightedCourseId);
      if (idx >= 0) {
        setActiveCategory('All');
        setActiveIndex(idx);
      }
    }
  }, [highlightedCourseId]);

  useEffect(() => {
    if (activeIndex >= filtered.length) setActiveIndex(0);
  }, [filtered.length, activeIndex]);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % filtered.length);

  return (
    <section
      id="courses"
      className="py-20 lg:py-28 bg-[#F8F5FC] border-y border-[#7541C8]/12 scroll-mt-20 relative overflow-hidden"
    >
      {/* Massive Kinetic Background Typography (Inspired by Programming Hero 00:11–00:18) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 inset-x-0 overflow-hidden opacity-[0.06]"
      >
        <div className="animate-marquee-left gap-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display font-extrabold text-7xl sm:text-8xl lg:text-[9rem] tracking-tight text-[#7541C8] whitespace-nowrap"
            >
              PRACTICAL SKILLS • REAL OPPORTUNITIES • DOKKHOZATRA •
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#7541C8] border border-[#7541C8]/15 text-xs font-bold uppercase tracking-wider mb-3">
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
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(0);
                  }}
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

        {/* 3D Perspective Rotating Card Showcase (Desktop) + Clean Stack (Mobile) */}
        <div
          style={{ perspective: '1400px' }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {filtered.map((course, idx) => {
            const isCenter = idx === activeIndex;
            const offset = idx - activeIndex;
            const rotateY =
              filtered.length === 1 ? 0 : offset === 0 ? 0 : offset < 0 ? 14 : -14;

            // Keep 2-column balanced view on desktop with 3D perspective emphasis on active card
            const colSpan =
              filtered.length === 1
                ? 'lg:col-span-12'
                : isCenter
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';

            return (
              <motion.article
                layout
                key={course.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  rotateY: isCenter ? 0 : rotateY * 0.35,
                  scale: isCenter ? 1 : 0.97,
                }}
                whileHover={{ y: -6, rotateY: 0, scale: 1.01 }}
                transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`${colSpan} group rounded-3xl bg-white border transition-shadow duration-300 overflow-hidden flex flex-col justify-between cursor-pointer ${
                  isCenter
                    ? 'border-[#7541C8] shadow-[0_24px_60px_-18px_rgba(117,65,200,0.28)] ring-2 ring-[#A982F0]/40'
                    : 'border-[#7541C8]/15 shadow-sm hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="p-3 pb-0 relative">
                    <MediaFrame
                      media={course.media}
                      aspectClass="aspect-[16/10]"
                      className="rounded-2xl"
                    />
                    <span className="absolute top-6 left-6 px-3 py-1 rounded-full text-[11px] font-bold bg-[#211536]/90 text-[#FFCB70] backdrop-blur-md shadow-sm">
                      {course.tag}
                    </span>
                    <span className="absolute top-6 right-6 font-bn text-xs font-bold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#211536] shadow-sm">
                      {course.bnTag}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#211536]/60">
                      <span className="font-bold text-[#7541C8] bg-[#E9DCFF]/65 px-2.5 py-0.5 rounded-full">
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
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onApply();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-xs shadow-sm hover:shadow-md hover:shadow-[#7541C8]/30 transition-all shrink-0 cursor-pointer"
                  >
                    Apply Now
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Focus Controls */}
        {filtered.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous program"
              className="w-10 h-10 rounded-full bg-white border border-[#7541C8]/20 text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-mono-spec text-xs font-bold text-[#7541C8] px-3">
              0{activeIndex + 1} / 0{filtered.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next program"
              className="w-10 h-10 rounded-full bg-white border border-[#7541C8]/20 text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
