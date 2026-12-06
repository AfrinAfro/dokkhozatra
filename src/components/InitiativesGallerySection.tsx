import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  MapPin,
  TrendingUp,
  X,
  Sparkles,
} from 'lucide-react';
import { IMPACT_METRICS, INITIATIVES, type InitiativeItem } from '../data/siteData';

export default function InitiativesGallerySection() {
  const [selectedInitiative, setSelectedInitiative] = useState<InitiativeItem | null>(null);

  return (
    <section id="initiatives" className="py-20 lg:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">
              <Camera className="w-4 h-4" />
              Flagship Initiatives & Gallery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Real Workshops. Real Youth.{' '}
              <span className="text-emerald-600">Real Impact.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            From TechBridge IT bootcamps to 3Zero youth forums, explore how Dokkhozatra turns
            practical learning into action across Bangladesh.
          </p>
        </div>

        {/* Impact Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-colors"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-slate-950 to-emerald-700 bg-clip-text text-transparent">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800 mt-1.5">
                {metric.label}
              </div>
              <div className="font-bn text-xs text-slate-400 mt-0.5">{metric.bnLabel}</div>
            </motion.div>
          ))}
        </div>

        {/* Asymmetric Masonry / Bento Gallery Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {INITIATIVES.map((item, idx) => {
            const isHeroCard = idx === 0;
            const colSpan = isHeroCard
              ? 'md:col-span-7 lg:col-span-7'
              : idx === 1
                ? 'md:col-span-5 lg:col-span-5'
                : idx === 2
                  ? 'md:col-span-5 lg:col-span-5'
                  : 'md:col-span-7 lg:col-span-7';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                onClick={() => setSelectedInitiative(item)}
                className={`${colSpan} group relative rounded-3xl overflow-hidden bg-slate-950 text-white cursor-pointer border border-slate-200/20 shadow-lg min-h-[340px] sm:min-h-[380px] flex flex-col justify-end`}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-85"
                />

                {/* Editorial Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B131E] via-[#0B131E]/60 to-transparent" />

                {/* Top Floating Tags */}
                <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                      {item.tag}
                    </span>
                    <span className="font-bn px-2.5 py-1 rounded-full bg-emerald-500/85 text-xs font-semibold text-white">
                      {item.bnTag}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative p-6 sm:p-7 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-emerald-300">
                    <span className="inline-flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {item.impactStat}
                    </span>
                    <span className="text-white/30">•</span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200/90 leading-relaxed line-clamp-2 max-w-xl">
                    {item.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Initiative Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedInitiative && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInitiative(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="relative h-60 sm:h-72 bg-slate-900">
                <img
                  src={selectedInitiative.image}
                  alt={selectedInitiative.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(null)}
                  aria-label="Close initiative details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-semibold">
                    {selectedInitiative.tag}
                  </span>
                  <span className="font-bn px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                    {selectedInitiative.bnTag}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selectedInitiative.impactStat}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {selectedInitiative.location}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-slate-950">
                  {selectedInitiative.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedInitiative.details}
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    Want to bring this program to your campus or community?
                  </span>
                  <a
                    href="#collaborate"
                    onClick={() => setSelectedInitiative(null)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-950 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors"
                  >
                    Host or Partner
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
