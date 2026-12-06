import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BookOpen, Wrench, Briefcase, Rocket, Compass } from 'lucide-react';
import { BRAND_INFO, CORE_VALUES, PATHWAY_STAGES } from '../data/siteContent';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

const STAGE_ICONS = [BookOpen, Wrench, Briefcase, Rocket];

const STAGE_GRADIENTS = [
  'from-[#211536] via-[#341D63] to-[#4E2A96]',
  'from-[#2E1859] via-[#562B9E] to-[#7541C8]',
  'from-[#3B1E72] via-[#6D38C9] to-[#8B5CF6]',
  'from-[#211536] via-[#452483] to-[#7541C8]',
];

export default function VisionBentoSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], [reducedMotion ? '100%' : '12%', '100%']);

  return (
    <section id="vision" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scroll-Driven Sticky Stacked Deck (Inspired by Programming Hero 00:20–00:35) */}
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Storytelling Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E9DCFF]/75 text-[#7541C8] text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                Our Vision & Learning Journey
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
                More than certificates.{' '}
                <span className="text-[#7541C8]">Built for real capability.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#211536]/70 leading-relaxed mt-4">
                Dokkhozatra transforms traditional education into a progressive 4-stage journey—so
                every learner moves from classroom knowledge to real self-reliance.
              </p>
            </div>

            {/* Vertical Scroll Progress Indicator */}
            <div className="hidden lg:flex items-stretch gap-4 p-5 rounded-2xl bg-[#F8F5FC] border border-[#7541C8]/15">
              <div className="w-1.5 rounded-full bg-[#E9DCFF] overflow-hidden shrink-0">
                <motion.div
                  style={{ height: progressHeight }}
                  className="w-full bg-gradient-to-b from-[#7541C8] via-[#8B5CF6] to-[#FFCB70] rounded-full"
                />
              </div>
              <div className="space-y-2">
                <span className="font-bn text-sm font-bold text-[#211536] block">
                  “{BRAND_INFO.pathwayBn}”
                </span>
                <span className="text-xs text-[#7541C8] font-semibold block">
                  Scroll to explore all 4 stages ↓
                </span>
              </div>
            </div>

            {/* Core Values Mini Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="p-3.5 rounded-2xl bg-[#F8F5FC] border border-[#7541C8]/12"
                >
                  <span
                    className={`inline-block w-2 h-2 rounded-full mb-1.5 ${
                      idx % 2 === 0 ? 'bg-[#7541C8]' : 'bg-[#FFCB70]'
                    }`}
                  />
                  <div className="font-display font-bold text-sm text-[#211536]">{val.title}</div>
                  <div className="font-bn text-xs text-[#7541C8] font-medium">{val.bn}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Stacked Sticky Cards (Desktop sticky stacking, clean vertical stack on mobile) */}
          <div className="lg:col-span-7 space-y-6">
            {PATHWAY_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const stickyOffset = `${6.5 + idx * 1.4}rem`;
              return (
                <motion.article
                  key={stage.num}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                  style={{ top: stickyOffset }}
                  className={`lg:sticky rounded-3xl bg-gradient-to-br ${STAGE_GRADIENTS[idx]} text-white p-7 sm:p-9 shadow-[0_20px_50px_-15px_rgba(33,21,54,0.3)] border border-[#A982F0]/25 overflow-hidden`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FFCB70]/15 blur-3xl"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#FFCB70]">
                        <Icon className="w-6 h-6" />
                      </span>
                      <div>
                        <span className="font-mono-spec text-xs font-bold uppercase tracking-wider text-[#B8F2D0]">
                          Stage {stage.num} / 04
                        </span>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                          {stage.title}
                        </h3>
                      </div>
                    </div>
                    <span className="font-bn text-sm font-bold px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#FFCB70]">
                      {stage.bn}
                    </span>
                  </div>

                  <p className="relative z-10 font-display font-semibold text-lg text-[#E9DCFF] mb-2">
                    {stage.headline}
                  </p>
                  <p className="relative z-10 text-sm sm:text-base text-[#F3EDFF]/90 leading-relaxed max-w-xl">
                    {stage.detail}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Non-Profit Social Enterprise Mission Banner */}
        <ScrollReveal className="mt-16 rounded-3xl bg-[#F8F5FC] border border-[#7541C8]/15 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#7541C8]">
              Non-Profit Social Enterprise · Bangladesh
            </span>
            <h3 className="font-display font-bold text-2xl text-[#211536]">
              Accessible Education & Equal Opportunities for the Next Generation.
            </h3>
            <p className="text-sm text-[#211536]/70 leading-relaxed">
              We connect Gen Z students, women, educators, and young entrepreneurs with real-world
              mentorship, digital fluency, and career readiness—without commercial barriers.
            </p>
          </div>
          <div className="font-bn font-bold text-lg text-[#7541C8] bg-white px-5 py-3 rounded-2xl border border-[#7541C8]/15 shadow-xs shrink-0">
            {BRAND_INFO.sloganBn}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
