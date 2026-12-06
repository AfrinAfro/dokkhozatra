import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BookOpen, Wrench, Briefcase, Rocket, Compass, Sparkles } from 'lucide-react';
import { BRAND_INFO, CORE_VALUES, PATHWAY_STAGES } from '../data/siteContent';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

const STAGE_ICONS = [BookOpen, Wrench, Briefcase, Rocket];

export default function VisionBentoSection() {
  const [activeStage, setActiveStage] = useState(1);
  const pathwayRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pathwayRef,
    offset: ['start 85%', 'end 55%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 1 : 0.15, 1]);
  const current = PATHWAY_STAGES[activeStage];

  return (
    <section id="vision" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9DCFF]/70 text-[#7541C8] text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              Our Vision & Pathway
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
              More than certificates.{' '}
              <span className="text-[#7541C8]">Built for real capability.</span>
            </h2>
          </div>
          <p className="font-bn text-sm sm:text-base font-semibold text-[#211536] bg-[#F8F5FC] px-4 py-3 rounded-2xl border border-[#7541C8]/15 max-w-md">
            “{BRAND_INFO.pathwayBn}”
          </p>
        </ScrollReveal>

        {/* Scroll-Animated 4-Stage Learning Pathway */}
        <div
          ref={pathwayRef}
          className="relative rounded-3xl bg-[#F8F5FC] border border-[#7541C8]/12 p-6 sm:p-8 lg:p-10 mb-8"
        >
          {/* Animated Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[5.25rem] left-20 right-20 h-[3px] bg-[#E9DCFF] rounded-full overflow-hidden"
          >
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#7541C8] via-[#8B5CF6] to-[#FFCB70]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {PATHWAY_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isActive = idx === activeStage;
              return (
                <motion.button
                  key={stage.num}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#211536] text-white border-[#211536] shadow-xl shadow-[#211536]/15'
                      : 'bg-white text-[#211536] border-[#7541C8]/12 hover:border-[#7541C8]/40 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-gradient-to-br from-[#7541C8] to-[#8B5CF6] text-white'
                          : 'bg-[#E9DCFF]/70 text-[#7541C8]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`font-mono-spec text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#FFCB70] text-[#211536]'
                          : 'bg-[#F8F5FC] text-[#7541C8]'
                      }`}
                    >
                      {stage.num}
                    </span>
                  </div>
                  <div className="font-display font-bold text-lg leading-snug">{stage.title}</div>
                  <div
                    className={`font-bn text-xs font-semibold mt-0.5 ${
                      isActive ? 'text-[#B8F2D0]' : 'text-[#7541C8]'
                    }`}
                  >
                    {stage.bn}
                  </div>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      isActive ? 'text-[#E9DCFF]/80' : 'text-[#211536]/65'
                    }`}
                  >
                    {stage.short}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Active Stage Story Panel */}
          <div className="rounded-2xl bg-white border border-[#7541C8]/15 p-5 sm:p-6 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7541C8]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Stage {current.num} · {current.title} ({current.bn})
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#211536]">
                    {current.headline}
                  </h3>
                </div>
                <p className="text-sm text-[#211536]/75 max-w-xl leading-relaxed">
                  {current.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mission & Core Values Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <ScrollReveal className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#211536] to-[#341E5C] text-white p-7 sm:p-9 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#8B5CF6]/30 blur-3xl"
            />
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#FFCB70] text-xs font-bold uppercase tracking-wider mb-4">
              Non-Profit Social Enterprise
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl leading-snug mb-3">
              Accessible Education & Equal Opportunities Across Bangladesh.
            </h3>
            <p className="text-[#E9DCFF]/80 text-sm sm:text-base leading-relaxed">
              Dokkhozatra bridges the gap between institutional degrees and real-world industry
              demands—empowering Gen Z students, women, and young entrepreneurs to build skills that
              lead to dignified careers and community impact.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="lg:col-span-5 rounded-3xl bg-[#F8F5FC] border border-[#7541C8]/15 p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7541C8]">
                Core Values
              </span>
              <h3 className="font-display font-bold text-2xl text-[#211536] mt-1 mb-5">
                {BRAND_INFO.sloganEn}
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="p-3.5 rounded-2xl bg-white border border-[#7541C8]/12 shadow-xs"
                >
                  <span
                    className={`inline-block w-2 h-2 rounded-full mb-2 ${
                      idx % 2 === 0 ? 'bg-[#7541C8]' : 'bg-[#FFCB70]'
                    }`}
                  />
                  <div className="font-display font-bold text-sm text-[#211536]">{val.title}</div>
                  <div className="font-bn text-xs text-[#7541C8] font-medium mt-0.5">{val.bn}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
