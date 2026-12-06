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
      className="relative pt-28 sm:pt-32 lg:pt-36 bg-[#FAF9F6] bg-editorial-dots border-b border-black/10 overflow-hidden"
    >
      {/* Layered Soft Radial Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full bg-[#CCFF00]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#FF5E3A]/15 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Kinetic Headline, Value Prop & Tactile Dual CTAs */}
          <div className="lg:col-span-6 space-y-7">
            {/* Live Community Pulse Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-black/10 shadow-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider text-[#121212]">
                🇧🇩 Bangladesh’s First Practical Learning System
              </span>
            </motion.div>

            {/* Oversized Tight-Tracking Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="space-y-4"
            >
              <h1 className="font-display font-extrabold text-[2.7rem] sm:text-6xl xl:text-[4.25rem] tracking-[-0.04em] leading-[0.98] text-[#121212]">
                Build Skills That{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 px-2.5 py-0.5 bg-[#CCFF00] rounded-xl -rotate-1 inline-block border border-black/15">
                    Create
                  </span>
                </span>{' '}
                Opportunities.
              </h1>

              {/* Bengali Slogan Highlight */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="font-bn text-lg sm:text-xl font-bold text-[#121212]">
                  “{BRAND_INFO.sloganBn}”
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FF5E3A]/12 text-[#FF5E3A] font-bn text-xs sm:text-sm font-bold border border-[#FF5E3A]/25">
                  {BRAND_INFO.subSloganBn}
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
            >
              <strong className="text-[#121212] font-semibold">
                Dokkhozatra ({BRAND_INFO.bnName})
              </strong>{' '}
              is a non-profit social enterprise helping ambitious learners build real-world skills
              through debate, leadership, communication, entrepreneurship, AI, and hands-on
              projects.
            </motion.p>

            {/* Dual Tactile Buttons with Smooth Hover Fill & Arrow Slide */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartLearning}
                className="group relative inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#121212] text-[#FAF9F6] font-display font-bold text-sm sm:text-base overflow-hidden shadow-[0_14px_30px_-10px_rgba(18,18,18,0.45)] cursor-pointer"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#121212]">
                  Start Learning
                </span>
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#CCFF00] text-[#121212] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#121212] group-hover:text-[#CCFF00]">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <span className="absolute inset-0 bg-[#CCFF00] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </motion.button>

              <motion.a
                href="#courses"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/90 text-[#121212] font-display font-bold text-sm sm:text-base border border-black/15 hover:border-[#121212] hover:bg-white shadow-xs transition-all"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>

            {/* Skill Pill Cluster */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="pt-2 flex flex-wrap items-center gap-2"
            >
              {HERO_SKILL_CHIPS.map((skill, idx) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-default ${
                    idx === 0 || idx === 4
                      ? 'bg-[#CCFF00]/75 text-[#121212] border-black/15'
                      : idx === 6
                        ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                        : 'bg-white/80 text-neutral-700 border-black/10'
                  }`}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Dynamic Layered Bento Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Main Layered Photo Card + Floating Pulse Badges */}
            <div className="relative group">
              <div className="rounded-[28px] bg-white p-3 border border-black/10 shadow-[0_24px_60px_-20px_rgba(18,18,18,0.18)]">
                <MediaFrame
                  media={SITE_MEDIA.hero.mainVisual}
                  className="rounded-[20px]"
                  caption="LIVE PRACTICAL COHORTS · BD"
                />
              </div>

              {/* Floating Top-Right Live Pulse Metric Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="hidden sm:flex items-center gap-3 absolute -top-5 -right-3 lg:-right-5 px-4 py-3 rounded-2xl bg-[#121212] text-[#FAF9F6] border border-white/15 shadow-xl"
              >
                <div className="w-9 h-9 rounded-xl bg-[#CCFF00] text-[#121212] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="font-display font-extrabold text-base text-white">12k+ Learners</div>
                  <div className="text-[11px] text-neutral-400">150+ Mentors · 4.9★ Rated</div>
                </div>
              </motion.div>

              {/* Floating Bottom-Left Rating Sticker */}
              <motion.div
                whileHover={{ rotate: 0, scale: 1.04 }}
                className="hidden sm:inline-flex items-center gap-1.5 absolute -bottom-3 left-6 px-3.5 py-1.5 rounded-full bg-[#CCFF00] text-[#121212] font-mono-spec text-[11px] font-bold border border-black/15 shadow-md -rotate-2"
              >
                <Star className="w-3.5 h-3.5 fill-[#121212]" />
                NON-PROFIT SOCIAL ENTERPRISE
              </motion.div>
            </div>

            {/* Interactive 4-Step Pathway Bento Strip right inside Hero */}
            <div className="rounded-[24px] bg-[#121212] text-[#FAF9F6] p-5 border border-white/10 shadow-xl bg-dark-dots">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] uppercase tracking-wider text-[#CCFF00]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Interactive Core Pathway
                </span>
                <span className="font-bn text-[11px] text-neutral-400">
                  শিক্ষা → দক্ষতা → কর্মসংস্থান → আত্মনির্ভরশীলতা
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
                {PATHWAY_STAGES.map((item, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#CCFF00] text-[#121212] border-[#CCFF00] shadow-md'
                          : 'bg-white/[0.04] text-neutral-300 border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="font-mono-spec text-[10px] opacity-70">{item.num}</div>
                      <div className="font-display font-bold text-xs sm:text-[13px] leading-tight mt-0.5">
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
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10"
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
      <div className="bg-[#121212] text-[#CCFF00] border-t border-white/10 py-3.5 overflow-hidden marquee-container">
        <div className="animate-marquee-left items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase whitespace-nowrap"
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
