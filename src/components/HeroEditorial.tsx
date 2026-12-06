import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap, Rocket, Award } from 'lucide-react';
import { BRAND_INFO, HERO_SKILL_CHIPS } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import { EASE_PREMIUM } from './MotionPrimitives';

interface HeroEditorialProps {
  onStartLearning: () => void;
}

export default function HeroEditorial({ onStartLearning }: HeroEditorialProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        background:
          'linear-gradient(135deg, #211536 0%, #2C1852 46%, #4E2796 86%, #6838BA 100%)',
      }}
      className="relative pt-28 pb-24 sm:pt-32 lg:pt-36 lg:pb-32 overflow-hidden text-white"
    >
      {/* Subtle Controlled Ambient Lighting — kept away from text legibility zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#A982F0]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] w-[360px] h-[260px] rounded-full bg-[#7541C8]/20 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Crisp High-Contrast Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#190E2B] border border-[#A982F0]/45 text-xs font-semibold text-white shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B8F2D0] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8F2D0]" />
              </span>
              <span>🇧🇩 Bangladesh’s First Practical Learning Education System</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
              className="space-y-3"
            >
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.7rem] leading-[1.07] tracking-[-0.03em] text-white">
                Build Skills That{' '}
                <span className="text-[#FFCB70]">Create Opportunities.</span>
              </h1>

              {/* High-Contrast Bengali Tagline */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="font-bn text-lg sm:text-xl font-bold text-white">
                  “{BRAND_INFO.sloganBn}”
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#190E2B] text-[#FFCB70] font-bn text-xs sm:text-sm font-semibold border border-[#FFCB70]/50">
                  {BRAND_INFO.subSloganBn}
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_PREMIUM }}
              className="text-base sm:text-lg text-[#F3EDFF] leading-relaxed max-w-xl"
            >
              <strong className="text-white font-bold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              is a non-profit social enterprise helping ambitious learners develop real-world skills
              through debate, leadership, communication, entrepreneurship, AI, and hands-on
              projects.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#FFCB70] hover:bg-[#FFD88F] text-[#211536] font-display font-extrabold text-sm sm:text-base shadow-[0_12px_30px_-8px_rgba(255,203,112,0.45)] transition-all cursor-pointer"
              >
                <span>Start Learning</span>
                <span className="w-9 h-9 rounded-full bg-[#211536] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </motion.button>

              <motion.a
                href="#courses"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#190E2B] text-white font-display font-bold text-sm sm:text-base border border-[#A982F0]/55 hover:bg-[#2A1748] hover:border-white transition-all"
              >
                Explore Programs
              </motion.a>
            </motion.div>

            {/* Crisp High-Contrast Skill Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="pt-2 flex flex-wrap items-center gap-2"
            >
              {HERO_SKILL_CHIPS.map((skill, idx) => (
                <span
                  key={skill}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    idx === 0 || idx === 6
                      ? 'bg-[#7541C8] text-white border-[#A982F0]/60'
                      : 'bg-[#1B102E] text-[#F3EDFF] border-[#A982F0]/35'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Cleanly Integrated Student Photography + Readable Floating Cards */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[26px] p-2.5 bg-[#1B102E] border border-[#A982F0]/35 shadow-[0_24px_60px_-15px_rgba(10,5,22,0.7)]">
              <div className="relative overflow-hidden rounded-[20px] aspect-[16/10] bg-[#211536]">
                <img
                  src={SITE_MEDIA.hero.mainVisual.src}
                  alt={SITE_MEDIA.hero.mainVisual.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211536]/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#190E2B]/90 border border-white/20 text-xs font-semibold text-white">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFCB70]" />
                    <span>Hands-On Practical Cohorts</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B8F2D0] text-[#211536] text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    Non-Profit Mission
                  </span>
                </div>
              </div>
            </div>

            {/* Crisp High-Contrast Floating Card 1 (Top Right) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -top-5 -right-3 lg:-right-5 px-4 py-3 rounded-2xl bg-white text-[#211536] shadow-xl border border-[#E9DCFF]"
            >
              <span className="w-9 h-9 rounded-xl bg-[#E9DCFF] text-[#7541C8] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-extrabold text-sm text-[#211536]">
                  Education → Skills
                </div>
                <div className="text-[11px] font-medium text-[#211536]/75">
                  Project-based learning
                </div>
              </div>
            </motion.div>

            {/* Crisp High-Contrast Floating Card 2 (Bottom Left) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-3 lg:-left-5 px-4 py-3 rounded-2xl bg-[#190E2B] text-white shadow-xl border border-[#A982F0]/45"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FFCB70] text-[#211536] flex items-center justify-center">
                <Rocket className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold text-sm text-white">
                  Employment → Self-Reliance
                </div>
                <div className="font-bn text-[11px] font-semibold text-[#FFCB70]">
                  দক্ষতা থেকে কর্মসংস্থান
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
