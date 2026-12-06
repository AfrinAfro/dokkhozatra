import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpenCheck,
  Cpu,
  BriefcaseBusiness,
  Lightbulb,
  Building2,
  HeartHandshake,
  GraduationCap,
  ChevronDown,
  Check,
  Sparkles,
} from 'lucide-react';
import { MISSION_PILLARS, type MissionPillar } from '../data/siteData';

const PILLAR_ICONS = [
  BookOpenCheck,
  Cpu,
  BriefcaseBusiness,
  Lightbulb,
  Building2,
  HeartHandshake,
  GraduationCap,
];

const FILTERS = [
  { id: 'all', label: 'All 7 Pillars' },
  { id: 'learners', label: 'Learners & Skills' },
  { id: 'career', label: 'Career & Startup' },
  { id: 'ecosystem', label: 'Ecosystem & Impact' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

const ACCENT_MAP: Record<string, { badge: string; icon: string; border: string }> = {
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700',
    icon: 'bg-emerald-500/10 text-emerald-600',
    border: 'hover:border-emerald-300',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700',
    icon: 'bg-indigo-500/10 text-indigo-600',
    border: 'hover:border-indigo-300',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-700',
    icon: 'bg-amber-500/10 text-amber-600',
    border: 'hover:border-amber-300',
  },
  rose: {
    badge: 'bg-rose-50 text-rose-700',
    icon: 'bg-rose-500/10 text-rose-600',
    border: 'hover:border-rose-300',
  },
  cyan: {
    badge: 'bg-cyan-50 text-cyan-700',
    icon: 'bg-cyan-500/10 text-cyan-600',
    border: 'hover:border-cyan-300',
  },
  violet: {
    badge: 'bg-violet-50 text-violet-700',
    icon: 'bg-violet-500/10 text-violet-600',
    border: 'hover:border-violet-300',
  },
  teal: {
    badge: 'bg-teal-50 text-teal-700',
    icon: 'bg-teal-500/10 text-teal-600',
    border: 'hover:border-teal-300',
  },
};

export default function MissionPillarsSection() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const visiblePillars: MissionPillar[] =
    filter === 'all'
      ? MISSION_PILLARS
      : MISSION_PILLARS.filter((p) => p.category === filter);

  return (
    <section
      id="pillars"
      className="py-20 lg:py-28 bg-slate-50/80 border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-3">
              <Sparkles className="w-4 h-4" />
              7 Core Mission Pillars
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              How We Re-Engineer Practical Learning.
            </h2>
            <p className="text-slate-600 text-base mt-3">
              Filter by focus area or tap any pillar to explore how Dokkhozatra drives measurable
              transformation from classroom to career.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter mission pillars"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs self-start"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Pillars Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visiblePillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id - 1];
              const accent = ACCENT_MAP[pillar.accent] || ACCENT_MAP.emerald;
              const isExpanded = expandedId === pillar.id;

              return (
                <motion.article
                  layout
                  key={pillar.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setExpandedId(isExpanded ? null : pillar.id)}
                  className={`group rounded-3xl bg-white p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isExpanded
                      ? 'border-slate-900 shadow-xl shadow-slate-900/8 ring-1 ring-slate-900/10'
                      : `border-slate-200/80 shadow-xs hover:shadow-lg ${accent.border}`
                  } ${pillar.id === 7 && filter === 'all' ? 'md:col-span-2 lg:col-span-3' : ''}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${accent.icon}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <span className="text-[11px] font-mono font-semibold text-slate-400">
                            PILLAR {pillar.number}
                          </span>
                          <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 transition-transform duration-300 shrink-0 ${
                          isExpanded ? 'rotate-180 bg-slate-950 text-white' : ''
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="mb-3">
                      <span
                        className={`inline-block font-bn text-xs font-semibold px-2.5 py-0.5 rounded-full ${accent.badge}`}
                      >
                        {pillar.bnTitle}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.shortDesc}</p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {pillar.fullDesc}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {pillar.highlights.map((item) => (
                                <span
                                  key={item}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-800"
                                >
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {!isExpanded && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-slate-800 transition-colors">
                      <span>Tap to explore pillar</span>
                      <span>→</span>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
