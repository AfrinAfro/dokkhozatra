import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Eye, Sparkles } from 'lucide-react';
import { BRAND_INFO, CORE_VALUES, HERO_STATS } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

export default function VisionBentoSection() {
  return (
    <section
      id="vision"
      className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-black/10 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono-spec text-xs uppercase tracking-widest text-[#FF5E3A] font-semibold mb-3">
              <Compass className="w-3.5 h-3.5" />
              Vision & Mission
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#121212] leading-[1.04]">
              More than certificates.{' '}
              <span className="text-neutral-400">Built for real capability.</span>
            </h2>
          </div>
          <p className="font-bn text-sm sm:text-base font-semibold text-neutral-700 bg-[#F3EFE6] px-4 py-2.5 rounded-2xl border border-black/10 max-w-md">
            “{BRAND_INFO.pathwayBn}”
          </p>
        </div>

        {/* Asymmetric Contrasting Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Deep Ink Charcoal (#121212) with Electric Lime & Custom Geometric Micro-Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 rounded-[28px] bg-[#121212] text-[#FAF9F6] p-7 sm:p-9 relative overflow-hidden border border-white/10 shadow-xl flex flex-col justify-between min-h-[320px]"
          >
            {/* Ambient Lime Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#CCFF00]/15 blur-3xl"
            />
            {/* Custom Geometric SVG Micro-Graphic */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 120"
              className="pointer-events-none absolute bottom-4 right-5 w-48 opacity-25"
              fill="none"
            >
              <path
                d="M12 96 L72 42 L132 68 L204 16"
                stroke="#CCFF00"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="12" cy="96" r="5" fill="#FAF9F6" />
              <circle cx="72" cy="42" r="6" fill="#CCFF00" />
              <circle cx="132" cy="68" r="6" fill="#FF5E3A" />
              <circle cx="204" cy="16" r="8" stroke="#CCFF00" strokeWidth="2" />
              <circle cx="204" cy="16" r="3.5" fill="#CCFF00" />
            </svg>

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono-spec text-[11px] uppercase tracking-wider text-[#CCFF00]">
                01 · Who We Are
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-snug max-w-xl">
                Bridging Institutional Education & Industry Reality in Bangladesh.
              </h3>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Thousands of talented graduates leave university each year without practical
                exposure. <strong className="text-white">Dokkhozatra ({BRAND_INFO.bnName})</strong>{' '}
                operates as a non-profit social enterprise closing that gap through hands-on
                projects, live mentorship, and real employability pipelines.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-spec text-[11px] uppercase tracking-wider text-neutral-400">
                Non-Profit Social Enterprise · Bangladesh
              </span>
              <span className="font-bn text-sm font-bold text-[#CCFF00]">
                {BRAND_INFO.subSloganBn} | {BRAND_INFO.subSloganEn}
              </span>
            </div>
          </motion.div>

          {/* Card 2: Warm Cream (#F3EFE6) Editorial Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5 rounded-[28px] bg-[#F3EFE6] text-[#121212] p-7 sm:p-9 border border-black/10 flex flex-col justify-between min-h-[320px] relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#FF5E3A]/15 blur-2xl"
            />
            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/10 font-mono-spec text-[11px] uppercase tracking-wider text-[#FF5E3A] font-semibold">
                <Eye className="w-3.5 h-3.5" />
                02 · Our Vision
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-snug">
                A Skill-Based, Inclusive Bangladesh.
              </h3>
              <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
                Where education unlocks innovation, entrepreneurship, and dignified social change—so
                every youth and woman can turn ambition into self-reliance.
              </p>
            </div>

            <div className="relative z-10 mt-7 p-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-black/10">
              <div className="font-bn font-bold text-lg text-[#121212]">{BRAND_INFO.sloganBn}</div>
              <div className="text-xs text-neutral-500 mt-0.5">{BRAND_INFO.sloganEn}</div>
            </div>
          </motion.div>

          {/* Card 3: Electric Lime (#CCFF00) Core Values Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-5 rounded-[28px] bg-[#CCFF00] text-[#121212] p-7 sm:p-8 border border-black/10 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] uppercase tracking-wider font-bold text-[#121212]/70 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                03 · Core Values
              </span>
              <h3 className="font-display font-extrabold text-2xl leading-snug mb-5">
                Four Principles That Drive Every Cohort.
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="p-3.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-black/10"
                >
                  <div className="font-display font-bold text-sm text-[#121212]">{val.title}</div>
                  <div className="font-bn text-xs font-semibold text-neutral-600 mt-0.5">
                    {val.bn}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Crisp Bordered White Editorial Impact + Photo Accent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-7 rounded-[28px] bg-white text-[#121212] p-7 sm:p-8 border border-black/10 shadow-xs grid sm:grid-cols-12 gap-6 items-center"
          >
            <div className="sm:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                  04 · Community Momentum
                </span>
                <a
                  href="#courses"
                  className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#121212] hover:text-[#FF5E3A] transition-colors"
                >
                  See Tracks <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-black/8"
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212]">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-neutral-600 mt-0.5 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Powered by student leaders, corporate mentors, and partner institutions nationwide.
              </p>
            </div>

            <div className="sm:col-span-5 group">
              <MediaFrame
                media={SITE_MEDIA.hero.stickerSnap}
                aspectClass="aspect-[4/3]"
                className="rounded-2xl border border-black/10"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
