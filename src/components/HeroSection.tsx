import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Wrench,
  Briefcase,
  Rocket,
  CheckCircle2,
  Handshake,
} from 'lucide-react';
import { BRAND, PATHWAY_STEPS } from '../data/siteData';

const STEP_ICONS = [BookOpen, Wrench, Briefcase, Rocket];

const ACCENT_STYLES = {
  indigo: {
    pill: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    iconBg: 'bg-indigo-500 text-white',
    ring: 'ring-indigo-400/50 border-indigo-400/60 bg-indigo-500/15',
    bar: 'from-indigo-500 to-indigo-400',
  },
  emerald: {
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    iconBg: 'bg-emerald-500 text-white',
    ring: 'ring-emerald-400/50 border-emerald-400/60 bg-emerald-500/15',
    bar: 'from-emerald-500 to-teal-400',
  },
  amber: {
    pill: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    iconBg: 'bg-amber-500 text-slate-950',
    ring: 'ring-amber-400/50 border-amber-400/60 bg-amber-500/15',
    bar: 'from-amber-500 to-orange-400',
  },
  rose: {
    pill: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    iconBg: 'bg-rose-500 text-white',
    ring: 'ring-rose-400/50 border-rose-400/60 bg-rose-500/15',
    bar: 'from-rose-500 to-pink-400',
  },
};

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Start highlighted on Practical Skills
  const activeStep = PATHWAY_STEPS[activeIndex];
  const activeStyle = ACCENT_STYLES[activeStep.accent];
  const ActiveIcon = STEP_ICONS[activeIndex];

  return (
    <section
      id="top"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-dot-grid"
    >
      {/* Ambient Mesh Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 w-[460px] h-[460px] rounded-full bg-indigo-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[520px] h-[240px] rounded-full bg-rose-400/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-emerald-200/80 shadow-xs text-xs sm:text-sm font-semibold text-slate-800"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>🇧🇩 Bangladesh’s First Practical Learning Education System</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-950 leading-[1.06]">
                Turn Academic Degrees Into{' '}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent">
                  Real-World Capability.
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                <span className="font-bn text-lg sm:text-xl font-bold text-slate-900">
                  “{BRAND.sloganBn}”
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="font-bn text-sm sm:text-base font-semibold text-emerald-700 bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200/70">
                  {BRAND.subSloganBn} | {BRAND.subSloganEn}
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              <strong className="text-slate-900 font-semibold">
                Dokkhozatra ({BRAND.bnName})
              </strong>{' '}
              is a non-profit social enterprise re-engineering how Bangladesh’s youth, women, and
              educators learn—transforming textbook knowledge into hands-on skills, meaningful
              employment, and bold entrepreneurship.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#initiatives"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 text-white font-semibold text-sm sm:text-base shadow-lg shadow-slate-900/15 hover:bg-emerald-600 hover:shadow-emerald-600/25 transition-all duration-300 active:scale-[0.98]"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#collaborate"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-sm sm:text-base border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-xs transition-all duration-300 active:scale-[0.98]"
              >
                <Handshake className="w-4 h-4 text-emerald-600" />
                Collaborate With Us
              </a>
            </motion.div>

            {/* Credibility Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Non-Profit Social Enterprise
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                Youth, Women & Educators
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-rose-500" />
                Industry-Aligned Learning
              </span>
            </motion.div>
          </div>

          {/* Right Interactive 4-Step Pathway Card */}
          <motion.div
            id="pathway"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-6 scroll-mt-28"
          >
            <div className="relative rounded-3xl bg-[#0B131E] text-white p-6 sm:p-8 shadow-2xl shadow-slate-900/20 border border-slate-800/80 overflow-hidden bg-dot-grid-dark">
              {/* Top glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-500/20 blur-3xl"
              />

              {/* Card Header */}
              <div className="relative flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    Interactive Pathway
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold mt-1">
                    The Dokkhozatra Journey
                  </h2>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-slate-300 border border-white/10">
                  Click or hover steps
                </span>
              </div>

              {/* 4-Step Selector Grid */}
              <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
                {PATHWAY_STEPS.map((step, idx) => {
                  const Icon = STEP_ICONS[idx];
                  const isActive = idx === activeIndex;
                  const style = ACCENT_STYLES[step.accent];
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`group text-left p-3 rounded-2xl border transition-all duration-200 cursor-pointer focus:outline-none ${
                        isActive
                          ? `${style.ring} ring-1 shadow-lg`
                          : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-200 ${
                            isActive
                              ? `${style.iconBg} scale-105`
                              : 'bg-white/10 text-slate-300 group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {step.stepNumber}
                        </span>
                      </div>
                      <div className="font-display font-bold text-xs sm:text-sm text-white leading-tight">
                        {step.title}
                      </div>
                      <div className="font-bn text-[11px] text-slate-400 mt-0.5">
                        {step.bnTitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Animated Progress Track */}
              <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-6">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${activeStyle.bar}`}
                  initial={false}
                  animate={{ width: `${((activeIndex + 1) / PATHWAY_STEPS.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                />
              </div>

              {/* Active Step Detail Panel */}
              <div className="relative min-h-[168px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-2xl bg-white/[0.05] border border-white/10 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center ${activeStyle.iconBg}`}
                        >
                          <ActiveIcon className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-bold text-lg text-white">
                              {activeStep.title}
                            </h3>
                            <span className="font-bn text-sm text-slate-300">
                              ({activeStep.bnTitle})
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">{activeStep.tagline}</p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full border ${activeStyle.pill}`}
                      >
                        Step {activeStep.stepNumber} / 04
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      {activeStep.description}
                    </p>

                    <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                      <span className="text-slate-400">Core Outcome:</span>
                      <span className="font-semibold text-white">{activeStep.outcome}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bengali Pathway Footer Strip */}
              <div className="relative mt-5 pt-4 border-t border-white/10 text-center">
                <p className="font-bn text-xs sm:text-sm text-emerald-300/90 font-medium">
                  “{BRAND.pathwayBn}”
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
