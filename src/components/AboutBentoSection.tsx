import { motion } from 'framer-motion';
import {
  Compass,
  Eye,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { BRAND, CORE_VALUES } from '../data/siteData';

const VALUE_ICONS = [Zap, Users, Sparkles, HeartHandshake];
const VALUE_COLORS = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/70',
  amber: 'bg-amber-50 text-amber-700 border-amber-200/70',
};

export default function AboutBentoSection() {
  return (
    <section id="about" className="py-20 lg:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">
            <Compass className="w-4 h-4" />
            About Dokkhozatra
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
            Education shouldn’t end at a certificate.{' '}
            <span className="text-slate-400">It should unlock capability.</span>
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Who We Are (Large Dark Feature Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 rounded-3xl bg-[#0B131E] text-white p-7 sm:p-9 relative overflow-hidden border border-slate-800 flex flex-col justify-between min-h-[300px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl"
            />
            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-semibold text-emerald-300">
                <Layers className="w-3.5 h-3.5" />
                Who We Are
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                Bridging Institutional Education & Industry Reality in Bangladesh
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Every year, hundreds of thousands of bright Bangladeshi students graduate with
                degrees yet struggle to enter the workforce due to a widening practical skills gap.{' '}
                <strong className="text-white">Dokkhozatra ({BRAND.bnName})</strong> exists to close
                that divide—building a nationwide, hands-on learning ecosystem powered by real
                mentors, practical curricula, and community-driven impact.
              </p>
            </div>

            <div className="relative mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-300">
                <ShieldCheck className="w-4 h-4" />
                <span>Non-Profit Social Enterprise • Mission First</span>
              </div>
              <span className="font-bn text-sm font-semibold text-white/90">
                {BRAND.subSloganBn}
              </span>
            </div>
          </motion.div>

          {/* Card 2: Our Vision (Vibrant Gradient Bento Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-indigo-700 text-white p-7 sm:p-9 relative overflow-hidden shadow-lg shadow-emerald-900/10 flex flex-col justify-between min-h-[300px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-48 h-48 rounded-full bg-white/15 blur-2xl"
            />
            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold text-white">
                <Eye className="w-3.5 h-3.5" />
                Our Vision
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                A Skill-Based, Inclusive Bangladesh
              </h3>
              <p className="text-emerald-50/95 text-sm sm:text-base leading-relaxed">
                We envision a Bangladesh where education sparks innovation, youth entrepreneurship,
                and dignified social change—where every learner, regardless of background, turns
                potential into self-reliance.
              </p>
            </div>

            <div className="relative mt-8 p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/15">
              <p className="font-bn text-base font-bold text-white">{BRAND.sloganBn}</p>
              <p className="text-xs text-emerald-100 mt-0.5">{BRAND.sloganEn}</p>
            </div>
          </motion.div>

          {/* Cards 3-6: Core Values Row */}
          {CORE_VALUES.map((val, idx) => {
            const Icon = VALUE_ICONS[idx];
            const colorClass = VALUE_COLORS[val.color as keyof typeof VALUE_COLORS];
            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="md:col-span-6 lg:col-span-3 rounded-3xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${colorClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-bn text-xs font-semibold text-slate-400">
                      {val.bnTitle}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
