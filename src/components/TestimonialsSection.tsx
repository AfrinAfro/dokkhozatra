import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';
import { DokkhozatraMark } from './Navbar';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#FAF9F6] bg-editorial-dots border-b border-black/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Header & Interactive Learner Tabs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block font-mono-spec text-xs uppercase tracking-widest text-[#FF5E3A] font-semibold mb-3">
                // Testimonials
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#121212] leading-[1.03]">
                Loved by Learners.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Thousands of learners have transformed their careers through practical learning,
                mentorship, and real-world projects with Dokkhozatra.
              </p>
            </div>

            <div className="space-y-2.5">
              {TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#121212] text-[#FAF9F6] border-[#121212] shadow-lg'
                        : 'bg-white/90 text-[#121212] border-black/10 hover:bg-white hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-full font-display font-extrabold text-xs flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#CCFF00] text-[#121212]'
                            : 'bg-[#F4F1EA] text-[#121212] border border-black/10'
                        }`}
                      >
                        {item.initials}
                      </span>
                      <div>
                        <div className="font-display font-bold text-sm sm:text-base leading-tight">
                          {item.name}
                        </div>
                        <div
                          className={`text-xs mt-0.5 ${
                            isSelected ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          {item.role}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono-spec text-[11px] font-bold ${
                        isSelected ? 'text-[#CCFF00]' : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Oversized Editorial Pull-Quote Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-white border border-black/10 shadow-[0_24px_60px_-24px_rgba(18,18,18,0.16)] p-7 sm:p-10 lg:p-12 min-h-[390px] flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#CCFF00]/25 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-black/8">
                <span className="inline-flex items-center gap-2 font-mono-spec text-xs uppercase tracking-wider text-neutral-500">
                  <Quote className="w-4 h-4 text-[#FF5E3A]" />
                  Verified Learner Story
                </span>
                <div className="flex items-center gap-2">
                  <DokkhozatraMark className="w-7 h-7" />
                  <span className="font-mono-spec text-[11px] font-semibold text-[#121212]">
                    Dokkhozatra · Practical Learning
                  </span>
                </div>
              </div>

              <div className="relative z-10 py-8">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={current.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.24 }}
                    className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.05rem] leading-[1.24] tracking-tight text-[#121212]"
                  >
                    “{current.quote}”
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="relative z-10 pt-6 border-t border-black/8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-lg text-[#121212]">
                    {current.name}
                  </div>
                  <div className="text-sm text-neutral-500">{current.role}</div>
                </div>
                <span className="font-mono-spec text-xs font-bold px-3.5 py-1.5 bg-[#CCFF00] text-[#121212] rounded-full border border-black/10">
                  {current.track}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
