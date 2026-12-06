import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { COURSES_AND_INITIATIVES } from '../data/siteContent';
import MediaFrame from './MediaFrame';

interface CoursesInitiativesSectionProps {
  onApply: () => void;
  highlightedCourseId?: string | null;
}

export default function CoursesInitiativesSection({
  onApply,
  highlightedCourseId,
}: CoursesInitiativesSectionProps) {
  const [selectedId, setSelectedId] = useState(COURSES_AND_INITIATIVES[0].id);

  useEffect(() => {
    if (highlightedCourseId) {
      setSelectedId(highlightedCourseId);
    }
  }, [highlightedCourseId]);

  const activeCourse =
    COURSES_AND_INITIATIVES.find((c) => c.id === selectedId) || COURSES_AND_INITIATIVES[0];

  return (
    <section
      id="courses"
      className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-[#121212] scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block font-mono-spec text-xs uppercase tracking-widest bg-[#FF5C35] text-white px-3 py-1 mb-4 border border-[#121212]">
              // Programs & Flagship Initiatives
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#121212] leading-[1.03]">
              Real Tracks. Zero Fluff.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-700 max-w-md">
            Switch between Dokkhozatra’s flagship practical learning initiatives—from TechBridge IT
            bootcamps to 3Zero youth forums and debate labs.
          </p>
        </div>

        {/* Interactive Track Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {COURSES_AND_INITIATIVES.map((course, idx) => {
            const isSelected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedId(course.id)}
                className={`text-left p-4 rounded-xl border border-[#121212] transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#121212] text-[#FAF9F6] ink-shadow-lime -translate-y-0.5'
                    : 'bg-white text-[#121212] hover:bg-[#F2EFE9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono-spec text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                      isSelected
                        ? 'bg-[#D4FF33] text-[#121212] border-[#D4FF33] font-bold'
                        : 'bg-[#FAF9F6] text-neutral-700 border-[#121212]/30'
                    }`}
                  >
                    0{idx + 1} · {course.category}
                  </span>
                </div>
                <div className="font-display font-bold text-sm sm:text-base leading-snug">
                  {course.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Initiative Editorial Spread */}
        <div className="border border-[#121212] bg-white rounded-3xl p-5 sm:p-8 lg:p-10 ink-shadow">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
              className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Photo Slot */}
              <div className="lg:col-span-6">
                <div className="p-3 bg-[#FAF9F6] border border-[#121212] rounded-2xl ink-shadow-sm">
                  <MediaFrame
                    media={activeCourse.media}
                    className="rounded-xl"
                    caption={activeCourse.category}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bn text-xs font-bold px-3 py-1 bg-[#D4FF33] text-[#121212] border border-[#121212] rounded-full">
                    {activeCourse.bnTag}
                  </span>
                  <span className="font-mono-spec text-xs text-neutral-600 px-3 py-1 bg-[#F2EFE9] border border-[#121212]/20 rounded-full">
                    {activeCourse.duration}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#121212] leading-tight">
                  {activeCourse.title}
                </h3>

                <p className="font-mono-spec text-xs uppercase tracking-wider text-[#FF5C35] font-semibold">
                  {activeCourse.format}
                </p>

                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {activeCourse.summary}
                </p>

                <div className="pt-2 space-y-2.5">
                  <span className="block font-mono-spec text-[11px] uppercase tracking-wider text-neutral-500">
                    What You Walk Away With:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeCourse.outcomes.map((out) => (
                      <span
                        key={out}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#121212] text-xs font-bold text-[#121212]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#FF5C35]" />
                        {out}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={onApply}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#121212] text-[#FAF9F6] font-display font-bold text-sm border border-[#121212] ink-shadow-lime hover:bg-[#D4FF33] hover:text-[#121212] transition-all cursor-pointer"
                  >
                    Apply for This Track
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
