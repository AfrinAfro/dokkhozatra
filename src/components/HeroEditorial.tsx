import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Star,
  GraduationCap,
  BookOpen,
  Heart,
  Users,
  BarChart3,
} from 'lucide-react';
import { BRAND_INFO } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import { AnimatedCounter, EASE_PREMIUM } from './MotionPrimitives';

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

  const visualY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -24]);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        background:
          'radial-gradient(circle at 76% 38%, rgba(139, 92, 246, 0.42) 0%, rgba(117, 65, 200, 0.22) 32%, rgba(33, 21, 54, 0.98) 68%), linear-gradient(135deg, #1A0E30 0%, #241345 48%, #3A1B73 100%)',
      }}
      className="relative pt-28 pb-20 sm:pt-32 lg:pt-32 lg:pb-24 overflow-hidden text-white"
    >
      {/* Subtle Controlled Purple Glow behind Right Visual Only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[6%] w-[460px] h-[460px] rounded-full bg-[#A982F0]/22 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN HERO SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT: Exact Reference Typography & Dual CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2B194D]/85 border border-[#A982F0]/35 text-xs sm:text-sm font-medium text-[#F3EDFF]"
            >
              <Star className="w-3.5 h-3.5 text-[#FFCB70] fill-[#FFCB70]" />
              <span>Bangladesh’s First Practical Learning Platform</span>
            </motion.div>

            {/* 3-Line Expressive Reference Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
            >
              <h1 className="font-display font-extrabold text-[2.75rem] sm:text-6xl xl:text-[4.15rem] leading-[1.03] tracking-[-0.03em]">
                <span className="block text-white">Build Skills That</span>
                <span className="block text-[#A982F0]">Create</span>
                <span className="relative inline-block bg-gradient-to-r from-[#FFCB70] via-[#FFB35C] to-[#FF9B54] bg-clip-text text-transparent pb-2">
                  Opportunities.
                  {/* Handwritten Curved SVG Underline */}
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 260 18"
                    fill="none"
                    className="w-[75%] h-4 mt-0.5 ml-auto"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: 'easeOut' }}
                  >
                    <motion.path
                      d="M4 12 C 55 4, 110 15, 162 8 C 195 4, 224 10, 256 12"
                      stroke="#FFCB70"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </h1>
            </motion.div>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_PREMIUM }}
              className="text-base sm:text-lg text-[#F3EDFF] leading-relaxed max-w-lg"
            >
              <strong className="text-white font-bold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              is a non-profit social enterprise helping the next generation build real skills
              through accessible education, community action, and greater opportunities.
            </motion.p>

            {/* Dual CTAs matching Reference */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.a
                href="#courses"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7541C8] via-[#8B5CF6] to-[#9F6BFF] text-white font-display font-bold text-sm sm:text-base shadow-[0_12px_32px_-6px_rgba(139,92,246,0.75)] hover:shadow-[0_16px_36px_-6px_rgba(169,130,240,0.9)] transition-all"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#vision"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-transparent text-white font-display font-semibold text-sm sm:text-base border border-[#A982F0]/55 hover:bg-white/10 hover:border-white transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-white text-[#211536] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-[#211536] ml-0.5" />
                </span>
                <span>Discover Our Mission</span>
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT: Student Collaboration Visual + 3D Floating Objects + Glowing Orbital Line */}
          <motion.div
            style={{ y: visualY }}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_PREMIUM }}
            className="lg:col-span-6 relative pt-10 pb-6 sm:pt-12 sm:pb-8"
          >
            {/* Glowing Lavender Arch Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-6 bottom-6 rounded-[44%] bg-gradient-to-tr from-[#7541C8]/50 via-[#A982F0]/65 to-[#E9DCFF]/45 blur-md opacity-85"
            />

            {/* Main Student Collaboration Visual */}
            <div className="relative z-10 mx-auto max-w-[540px] rounded-[28px] overflow-hidden border border-[#E9DCFF]/30 shadow-[0_28px_70px_-15px_rgba(12,5,28,0.85)] bg-[#211536]">
              <img
                src={SITE_MEDIA.hero.mainVisual.src}
                alt={SITE_MEDIA.hero.mainVisual.alt}
                className="w-full aspect-[16/10] object-cover"
              />
              {/* Soft Purple Bottom Lighting Blend */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211536]/65 via-transparent to-[#7541C8]/15" />
            </div>

            {/* Animated Glowing Orbital Ring SVG wrapping around visual */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 320"
              fill="none"
              className="pointer-events-none absolute -inset-x-4 top-1/2 -translate-y-1/2 w-[calc(100%+2rem)] h-auto z-20 hidden sm:block"
            >
              <defs>
                <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A982F0" stopOpacity="0.15" />
                  <stop offset="35%" stopColor="#E9DCFF" stopOpacity="0.95" />
                  <stop offset="75%" stopColor="#A982F0" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
                </linearGradient>
                <filter id="orbitGlow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <motion.path
                d="M 45 145 C 25 225, 190 285, 365 255 C 510 230, 585 170, 555 110"
                stroke="url(#orbitGrad)"
                strokeWidth="2.4"
                strokeLinecap="round"
                filter="url(#orbitGlow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.35, ease: 'easeOut' }}
              />
              <motion.circle
                cx="555"
                cy="110"
                r="4.5"
                fill="#FFFFFF"
                filter="url(#orbitGlow)"
                animate={reducedMotion ? undefined : { opacity: [0.5, 1, 0.5], scale: [0.9, 1.25, 0.9] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>

            {/* Floating Info Card 1: "Learn • Upskill • Grow / With Dokkhozatra" */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute top-1 left-10 lg:left-8 z-30 px-4 py-2.5 rounded-2xl bg-white text-[#211536] shadow-2xl border border-[#E9DCFF] -rotate-2"
            >
              <span className="w-8 h-8 rounded-lg bg-[#E9DCFF] text-[#7541C8] flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-extrabold text-xs sm:text-sm text-[#211536]">
                  Learn • Upskill • Grow
                </div>
                <div className="text-[11px] font-medium text-[#211536]/65">With Dokkhozatra</div>
              </div>
            </motion.div>

            {/* Floating Info Card 2: "A Stronger Youth Community" */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2.5 absolute top-16 -right-2 lg:-right-4 z-30 px-4 py-2.5 rounded-2xl bg-[#E9DCFF]/95 backdrop-blur-md text-[#211536] shadow-xl border border-white/60"
            >
              <span className="w-8 h-8 rounded-xl bg-[#7541C8] text-white flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold text-xs text-[#211536]">A Stronger</div>
                <div className="text-[11px] font-medium text-[#211536]/75">Youth Community</div>
              </div>
            </motion.div>

            {/* Floating 3D Object 1: Purple Book (Top Left) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -8, 0], rotate: [-12, -6, -12] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute top-3 -left-2 z-20 w-11 h-11 rounded-xl bg-gradient-to-br from-[#A982F0] to-[#6D28D9] text-white items-center justify-center shadow-lg shadow-[#7541C8]/40 border border-white/30"
              aria-hidden="true"
            >
              <BookOpen className="w-5 h-5" />
            </motion.div>

            {/* Floating 3D Object 2: Outlined Graduation Cap (Top Right) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0], rotate: [6, 12, 6] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-2 right-20 z-20 text-[#E9DCFF]/90 drop-shadow-[0_0_12px_rgba(233,220,255,0.5)]"
              aria-hidden="true"
            >
              <GraduationCap className="w-10 h-10 stroke-[1.6]" />
            </motion.div>

            {/* Floating 3D Object 3: </> Coding Cube (Bottom Left) */}
            <motion.button
              type="button"
              onClick={onStartLearning}
              aria-label="Explore coding and tech skills"
              animate={reducedMotion ? undefined : { y: [0, 8, 0], rotate: [-8, -2, -8] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute bottom-2 left-2 z-30 w-13 h-13 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] text-white font-mono-spec font-bold text-lg items-center justify-center shadow-xl shadow-[#7541C8]/50 border border-white/30 cursor-pointer"
            >
              {'</>'}
            </motion.button>

            {/* Floating 3D Object 4: Rocket Illustration (Bottom Right) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -9, 0], x: [0, 4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute bottom-0 -right-1 z-30 w-16 h-16 drop-shadow-[0_12px_20px_rgba(139,92,246,0.5)]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                <path
                  d="M44 12C33 15 24 24 21 35L29 43C40 40 49 31 52 20L44 12Z"
                  fill="url(#rocketBody)"
                  stroke="#E9DCFF"
                  strokeWidth="1.5"
                />
                <circle cx="38" cy="26" r="5" fill="#211536" stroke="#E9DCFF" strokeWidth="1.5" />
                <path d="M21 35L13 37L19 45L29 43" fill="#7541C8" />
                <path d="M18 45C13 48 11 53 12 56C16 55 21 53 24 48" fill="#FFCB70" />
                <path d="M19 46C16 48 15 51 15 53C18 52 20 51 22 48" fill="#FF6B4A" />
                <defs>
                  <linearGradient id="rocketBody" x1="20" y1="42" x2="52" y2="12">
                    <stop stopColor="#8B5CF6" />
                    <stop offset="1" stopColor="#E9DCFF" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Glowing 4-Point Sparkle Star */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="hidden sm:block absolute top-1/3 -left-5 z-20 w-7 h-7"
              animate={reducedMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z"
                fill="#E9DCFF"
              />
            </motion.svg>
          </motion.div>
        </div>

        {/* HORIZONTAL 4-ITEM STATISTICS BAR (Strictly Verified Project Data) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_PREMIUM }}
          className="mt-12 lg:mt-14 rounded-2xl bg-[#251447]/80 backdrop-blur-md border border-[#A982F0]/28 shadow-xl px-5 py-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#A982F0]/20"
        >
          <div className="flex items-center gap-3.5 lg:pr-6">
            <span className="w-11 h-11 rounded-xl bg-[#7541C8]/30 border border-[#A982F0]/30 text-[#E9DCFF] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-white leading-none">
                <AnimatedCounter target={12} suffix="K+" />
              </div>
              <div className="text-xs text-[#E9DCFF]/80 mt-1">Learners</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-6">
            <span className="w-11 h-11 rounded-xl bg-[#7541C8]/30 border border-[#A982F0]/30 text-[#E9DCFF] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-white leading-none">
                <AnimatedCounter target={150} suffix="+" />
              </div>
              <div className="text-xs text-[#E9DCFF]/80 mt-1">Mentors & Resources</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-6">
            <span className="w-11 h-11 rounded-xl bg-[#FFCB70]/15 border border-[#FFCB70]/35 text-[#FFCB70] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 fill-[#FFCB70]" />
            </span>
            <div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-white leading-none">
                <AnimatedCounter target={100} suffix="%" />
              </div>
              <div className="text-xs text-[#E9DCFF]/80 mt-1">Mission Driven</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:pl-6">
            <span className="w-11 h-11 rounded-xl bg-[#B8F2D0]/15 border border-[#B8F2D0]/35 text-[#B8F2D0] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display font-bold text-sm sm:text-[15px] text-white leading-snug">
                Accessible Learning
              </div>
              <div className="text-xs text-[#E9DCFF]/80">for Everyone</div>
            </div>
          </div>
        </motion.div>

        {/* Animated Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#vision"
            aria-label="Scroll to Vision section"
            className="flex flex-col items-center gap-1.5 text-[#E9DCFF]/75 hover:text-white transition-colors"
          >
            <span className="w-5 h-8 rounded-full border-2 border-[#E9DCFF]/60 flex justify-center pt-1.5">
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 rounded-full bg-[#FFCB70]"
              />
            </span>
          </a>
        </div>
      </div>

      {/* Flowing Purple Bottom Wave Shapes (Matching Reference) */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 inset-x-0 leading-none">
        <svg viewBox="0 0 1440 110" fill="none" className="w-full h-14 sm:h-20 lg:h-24" preserveAspectRatio="none">
          <path
            d="M0 45 C 240 110, 480 5, 760 55 C 1020 100, 1240 20, 1440 60 L 1440 110 L 0 110 Z"
            fill="#7541C8"
            fillOpacity="0.32"
          />
          <path
            d="M0 78 C 320 18, 620 105, 960 62 C 1180 35, 1340 85, 1440 70 L 1440 110 L 0 110 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
