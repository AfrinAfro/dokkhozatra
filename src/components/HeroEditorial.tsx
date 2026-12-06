import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles, Users, Star } from 'lucide-react';
import { BRAND_INFO, HERO_SKILL_CHIPS, PATHWAY_STAGES } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

interface HeroEditorialProps {
  onStartLearning: () => void;
}

const TICKER_ITEMS = [
  'PRACTICAL LEARNING',
  'SKILLS TO EMPLOYMENT',
  'YOUTH EMPOWERMENT',
  'DOKKHOZATRA',
  'দক্ষতা থেকে কর্মসংস্থান',
  'আজকের শিক্ষা, আগামীর সক্ষমতা',
];

export default function HeroEditorial({ onStartLearning }: HeroEditorialProps) {
  const [activeStage, setActiveStage] = useState(1);
  const stage = PATHWAY_STAGES[activeStage];

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 lg:pt-28 bg-[#FAF9F6] bg-editorial-dots border-b border-black/[0.12] overflow-hidden"
    >
      {/* Subtle Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-[#CCFF00]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[-8%] w-[460px] h-[460px] rounded-full bg-[#FF5E3A]/12 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT: Balanced Above-the-Fold Headline, Subtext, Dual CTAs & Sleek Skill Pills */}
          <div className="lg:col-span-6 space-y-5">
            {/* Live Community Pulse Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.12] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono-spec text-[11px] font-medium tracking-wide text-neutral-800">
                🇧🇩 Bangladesh’s First Practical Learning System
              </span>
            </motion.div>

            {/* Sharp, Balanced Plus Jakarta Sans Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-3"
            >
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.55rem] tracking-[-0.03em] leading-[1.06] text-[#121212]">
                Build Skills That{' '}
                <span className="inline-block px-2.5 py-0.5 bg-[#CCFF00] rounded-xl">
                  Create
                </span>{' '}
                Opportunities.
              </h1>

              {/* Clean Bilingual Tagline Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-bn text-base sm:text-lg font-bold text-[#121212]">
                  “{BRAND_INFO.sloganBn}”
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FF5E3A]/10 text-[#FF5E3A] font-bn text-xs sm:text-sm font-semibold border border-[#FF5E3A]/20">
                  {BRAND_INFO.subSloganBn}
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-base text-neutral-600 leading-relaxed max-w-xl"
            >
              <strong className="text-[#121212] font-semibold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              is a non-profit social enterprise helping ambitious learners build real-world skills
              through debate, leadership, communication, entrepreneurship, AI, and hands-on
              projects.
            </motion.p>

            {/* Dual Tactile Buttons (Clearly Above the Fold) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#121212] text-[#FAF9F6] font-display font-bold text-sm sm:text-[15px] overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#121212]">
                  Start Learning
                </span>
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#CCFF00] text-[#121212] flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#121212] group-hover:text-[#CCFF00]">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <span className="absolute inset-0 bg-[#CCFF00] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </motion.button>

              <motion.a
                href="#courses"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#121212] font-display font-bold text-sm sm:text-[15px] border border-black/[0.12] shadow-sm hover:shadow-md hover:border-black/25 transition-all"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>

            {/* Sleek, Uniformly Aligned Skill Pills (No Tilts, Lightweight) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="pt-1 flex flex-wrap items-center gap-2"
            >
              {HERO_SKILL_CHIPS.map((skill, idx) => (
                <span
                  key={skill}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-default ${
                    idx === 0 || idx === 4
                      ? 'bg-[#CCFF00]/55 text-[#121212] border-black/[0.12]'
                      : idx === 6
                        ? 'bg-[#FF5E3A]/12 text-[#FF5E3A] border-[#FF5E3A]/25'
                        : 'bg-white/90 text-neutral-700 border-black/[0.12] hover:border-black/25'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Single Clean Hero Media Frame + Sleek Non-Overlapping Pills & Pathway */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Clean Hero Media Card */}
            <div className="group rounded-3xl bg-white p-3 border border-black/[0.12] shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-black/[0.12]">
                    <Users className="w-3.5 h-3.5 text-[#121212]" />
                    <strong className="text-[#121212]">12k+</strong> Learners
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-black/[0.12]">
                    <Star className="w-3.5 h-3.5 text-[#FF5E3A] fill-[#FF5E3A]" />
                    <strong className="text-[#121212]">4.9</strong> · 150+ Mentors
                  </span>
                </div>
                <span className="font-mono-spec text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#CCFF00] text-[#121212] font-semibold">
                  Non-Profit
                </span>
              </div>

              <MediaFrame
                media={SITE_MEDIA.hero.mainVisual}
                aspectClass="aspect-[16/10]"
                className="rounded-2xl"
                caption="LIVE PRACTICAL COHORTS · BD"
              />
            </div>

            {/* Sleek Interactive 4-Step Pathway Strip */}
            <div className="rounded-3xl bg-[#121212] text-[#FAF9F6] p-4 sm:p-5 border border-black/[0.12] shadow-sm bg-dark-dots">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] uppercase tracking-wider text-[#CCFF00]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Core Pathway
                </span>
                <span className="font-bn text-[11px] text-neutral-400">
                  শিক্ষা → দক্ষতা → কর্মসংস্থান → আত্মনির্ভরশীলতা
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                {PATHWAY_STAGES.map((item, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      className={`text-left px-3 py-2 rounded-2xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#CCFF00] text-[#121212] border-[#CCFF00]'
                          : 'bg-white/[0.04] text-neutral-300 border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="font-mono-spec text-[10px] opacity-70">{item.num}</div>
                      <div className="font-display font-bold text-xs leading-tight mt-0.5">
                        {item.title}
                      </div>
                      <div
                        className={`font-bn text-[10px] mt-0.5 ${
                          isActive ? 'text-[#121212]/80 font-semibold' : 'text-neutral-400'
                        }`}
                      >
                        {item.bn}
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.num}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="px-3.5 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10"
                >
                  <p className="text-xs text-neutral-200 leading-relaxed">
                    <strong className="text-[#CCFF00]">{stage.headline}:</strong> {stage.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sleek Running Marquee Strip */}
      <div className="bg-[#121212] text-[#CCFF00] border-t border-white/10 py-3 overflow-hidden marquee-container">
        <div className="animate-marquee-left items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 font-display font-bold text-xs tracking-[0.12em] uppercase whitespace-nowrap"
            >
              <span className={text.match(/[\u0980-\u09FF]/) ? 'font-bn tracking-normal text-sm' : ''}>
                {text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E3A]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
