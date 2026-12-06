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

  // Subtle parallax lift for the hero image card
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -36]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -56]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-28 pb-24 sm:pt-32 lg:pt-36 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#211536] via-[#2C184F] to-[#1A102D] text-white bg-dark-purple-grid"
    >
      {/* Living Animated Ambient Purple & Warm Gold Orbs */}
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#7541C8]/35 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { x: [0, -20, 0], y: [0, 22, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 right-[-8%] w-[480px] h-[480px] rounded-full bg-[#8B5CF6]/30 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 w-[360px] h-[220px] rounded-full bg-[#FFCB70]/12 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Staggered Kinetic Copy & High-Craft CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-[#E9DCFF]/20 text-xs font-semibold text-[#E9DCFF]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B8F2D0] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8F2D0]" />
              </span>
              <span>🇧🇩 Bangladesh’s First Practical Learning Education System</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
              className="space-y-3"
            >
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.75rem] leading-[1.06] tracking-[-0.03em] text-white">
                Build Skills That{' '}
                <span className="bg-gradient-to-r from-[#FFCB70] via-[#FFE2A8] to-[#B8F2D0] bg-clip-text text-transparent">
                  Create Opportunities.
                </span>
              </h1>

              {/* Bengali Tagline */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="font-bn text-lg sm:text-xl font-bold text-[#E9DCFF]">
                  “{BRAND_INFO.sloganBn}”
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FFCB70]/15 text-[#FFCB70] font-bn text-xs sm:text-sm font-semibold border border-[#FFCB70]/30">
                  {BRAND_INFO.subSloganBn}
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
              className="text-base sm:text-lg text-[#E9DCFF]/80 leading-relaxed max-w-xl"
            >
              <strong className="text-white font-semibold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              is a non-profit social enterprise helping ambitious learners develop real-world skills
              through debate, leadership, communication, entrepreneurship, AI, and hands-on
              projects.
            </motion.p>

            {/* Primary & Secondary CTAs (Programming Hero-inspired arrow-badge pill) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-sm sm:text-base shadow-[0_14px_34px_-8px_rgba(139,92,246,0.6)] hover:shadow-[0_18px_40px_-8px_rgba(169,130,240,0.75)] transition-all cursor-pointer"
              >
                <span>Start Learning</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#7541C8] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </motion.button>

              <motion.a
                href="#courses"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] backdrop-blur-md text-white font-display font-semibold text-sm sm:text-base border border-white/20 hover:bg-white/[0.15] hover:border-[#E9DCFF]/40 transition-all"
              >
                Explore Programs
              </motion.a>
            </motion.div>

            {/* Skill Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-2 flex flex-wrap items-center gap-2"
            >
              {HERO_SKILL_CHIPS.map((skill, idx) => (
                <span
                  key={skill}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    idx === 0 || idx === 6
                      ? 'bg-[#7541C8]/40 text-[#E9DCFF] border-[#A982F0]/40'
                      : 'bg-white/[0.06] text-[#E9DCFF]/80 border-white/12'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Parallax Student-Focused Visual + Floating Glass Badges */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_PREMIUM }}
            className="lg:col-span-6 relative"
          >
            {/* Glowing Purple Frame Aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[32px] bg-gradient-to-tr from-[#7541C8]/50 via-[#A982F0]/30 to-[#FFCB70]/35 blur-2xl opacity-70"
            />

            <div className="relative rounded-[26px] p-2.5 bg-white/[0.08] backdrop-blur-xl border border-white/20 shadow-2xl">
              <div className="relative overflow-hidden rounded-[20px] aspect-[16/10] bg-[#211536]">
                <img
                  src={SITE_MEDIA.hero.mainVisual.src}
                  alt={SITE_MEDIA.hero.mainVisual.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211536]/75 via-transparent to-transparent" />

                {/* Bottom Caption Inside Image */}
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#211536]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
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

            {/* Floating Ambient Pill 1 (Top Right) */}
            <motion.div
              style={{ y: badgeY }}
              animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -top-5 -right-3 lg:-right-5 px-4 py-3 rounded-2xl bg-white text-[#211536] shadow-xl shadow-[#211536]/25 border border-[#E9DCFF]"
            >
              <span className="w-9 h-9 rounded-xl bg-[#E9DCFF] text-[#7541C8] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-extrabold text-sm">Education → Skills</div>
                <div className="text-[11px] text-[#211536]/60">Project-based learning</div>
              </div>
            </motion.div>

            {/* Floating Ambient Pill 2 (Bottom Left) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-3 lg:-left-5 px-4 py-3 rounded-2xl bg-[#211536]/95 backdrop-blur-xl text-white shadow-xl border border-[#A982F0]/35"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FFCB70] text-[#211536] flex items-center justify-center">
                <Rocket className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold text-sm">Employment → Self-Reliance</div>
                <div className="font-bn text-[11px] text-[#E9DCFF]">দক্ষতা থেকে কর্মসংস্থান</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
