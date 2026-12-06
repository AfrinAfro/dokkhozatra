import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { BRAND_INFO, HERO_SKILL_CHIPS, HERO_STATS } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

interface HeroEditorialProps {
  onStartLearning: () => void;
}

const TICKER_ITEMS = [
  'PRACTICAL LEARNING',
  'SKILLS TO EMPLOYMENT',
  'YOUTH EMPOWERMENT',
  'দক্ষতা থেকে কর্মসংস্থান',
  'EDUCATION → SKILLS → EMPLOYMENT → SELF-RELIANCE',
  'আজকের শিক্ষা, আগামীর সক্ষমতা',
];

export default function HeroEditorial({ onStartLearning }: HeroEditorialProps) {
  return (
    <section id="home" className="relative bg-zine-grid border-b border-[#121212] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-7 mb-8 border-b border-[#121212]/20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212] text-[#D4FF33] text-xs font-mono-spec uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Future Leaders · 🇧🇩 Non-Profit Social Enterprise
          </div>
          <div className="font-bn text-sm sm:text-base font-bold text-[#121212] bg-[#D4FF33] px-3.5 py-1 border border-[#121212] -rotate-1 ink-shadow-sm">
            “{BRAND_INFO.sloganBn}”
          </div>
        </div>

        {/* Broken-Grid Magazine Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-display font-extrabold text-[2.65rem] sm:text-6xl xl:text-[4.55rem] tracking-[-0.035em] leading-[0.98] text-[#121212]"
            >
              Build Skills That{' '}
              <span className="inline-block bg-[#D4FF33] px-2.5 pb-1 border border-[#121212] -rotate-1">
                Create
              </span>{' '}
              Opportunities.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl"
            >
              <strong className="text-[#121212] font-bold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              helps ambitious learners develop real-world skills through debate, leadership,
              communication, entrepreneurship, public speaking, and practical learning experiences
              designed for future success.
            </motion.p>

            {/* Tactile Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={onStartLearning}
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#121212] text-[#FAF9F6] font-display font-bold text-sm sm:text-base border border-[#121212] ink-shadow-lime hover:bg-[#D4FF33] hover:text-[#121212] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Start Learning
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-[#121212] font-display font-bold text-sm sm:text-base border border-[#121212] ink-shadow-sm hover:bg-[#FF5C35] hover:text-white hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                Explore Programs
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Tactile Sticker Skill Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="pt-2"
            >
              <span className="block font-mono-spec text-[11px] uppercase tracking-wider text-neutral-500 mb-3">
                Core Skill Tracks / What You Practice:
              </span>
              <div className="flex flex-wrap gap-2">
                {HERO_SKILL_CHIPS.map((chip) => (
                  <motion.span
                    key={chip.label}
                    whileHover={{ scale: 1.07, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className={`inline-block px-3.5 py-1.5 rounded-full border border-[#121212] text-xs sm:text-sm font-bold cursor-default select-none ink-shadow-sm ${chip.rotate} ${chip.bg}`}
                  >
                    {chip.label}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Editorial Stat Ledger */}
            <div className="grid grid-cols-3 border border-[#121212] bg-white ink-shadow max-w-xl mt-4">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-4 sm:p-5 ${idx !== 2 ? 'border-r border-[#121212]' : ''}`}
                >
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] tracking-tight">
                    {stat.value}
                  </div>
                  <div className="font-mono-spec text-[11px] uppercase tracking-wider text-neutral-600 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Collage / Editorial Visual Stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="lg:col-span-5 relative pt-2 lg:pt-4"
          >
            {/* Primary Workshop Frame */}
            <motion.div
              whileHover={{ rotate: -0.7, y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="bg-white p-3 sm:p-4 border border-[#121212] ink-shadow rounded-2xl"
            >
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#121212]/15 font-mono-spec text-[11px] text-neutral-600">
                <span>ISSUE 01 // PRACTICAL LEARNING</span>
                <span className="px-2 py-0.5 bg-[#D4FF33] text-[#121212] border border-[#121212] font-bold">
                  LIVE COHORTS
                </span>
              </div>
              <MediaFrame
                media={SITE_MEDIA.hero.mainVisual}
                className="rounded-xl"
                caption="DHAKA & NATIONWIDE"
              />
              <div className="pt-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-bn font-bold text-[#121212]">
                  {BRAND_INFO.subSloganBn} | {BRAND_INFO.subSloganEn}
                </span>
                <span className="font-mono-spec text-[10px] uppercase text-[#FF5C35] font-semibold">
                  EST. BANGLADESH
                </span>
              </div>
            </motion.div>

            {/* Secondary Overlapping Polaroid Cutout (hidden on tiny screens for cleanliness) */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="hidden sm:block w-56 ml-auto -mt-10 mr-3 relative z-10 bg-[#121212] p-2.5 border border-[#121212] ink-shadow-coral rounded-xl rotate-2"
            >
              <MediaFrame media={SITE_MEDIA.hero.stickerSnap} dark className="rounded-lg" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Marquee Ticker */}
      <div className="bg-[#121212] text-[#D4FF33] border-t border-[#121212] py-3.5 overflow-hidden marquee-container">
        <div className="animate-marquee-left items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 font-display font-bold text-xs sm:text-sm tracking-widest uppercase whitespace-nowrap"
            >
              <span className={text.match(/[\u0980-\u09FF]/) ? 'font-bn tracking-normal text-sm' : ''}>
                {text}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#FF5C35] inline-block" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
