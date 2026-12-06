import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';
import { DokkhozatraMark } from './Navbar';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#F8F5FC] bg-purple-dots border-t border-[#7541C8]/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Header & Interactive Learner Tabs */}
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#7541C8] border border-[#7541C8]/15 text-xs font-bold uppercase tracking-wider mb-3">
                Testimonials
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
                Loved by Learners.
              </h2>
              <p className="text-sm sm:text-base text-[#211536]/65 mt-3 leading-relaxed">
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
                        ? 'bg-[#211536] text-white border-[#211536] shadow-lg shadow-[#211536]/15'
                        : 'bg-white text-[#211536] border-[#7541C8]/12 hover:border-[#7541C8]/35'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-full font-display font-bold text-xs flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#7541C8] to-[#8B5CF6] text-white'
                            : 'bg-[#E9DCFF]/70 text-[#7541C8]'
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
                            isSelected ? 'text-[#E9DCFF]/75' : 'text-[#211536]/55'
                          }`}
                        >
                          {item.role}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono-spec text-[11px] font-bold ${
                        isSelected ? 'text-[#FFCB70]' : 'text-[#7541C8]/50'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Smooth Sliding Quote Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#7541C8]/15 shadow-[0_24px_60px_-24px_rgba(33,21,54,0.14)] p-7 sm:p-10 lg:p-12 min-h-[390px] flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#E9DCFF]/70 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-[#7541C8]/10">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7541C8]">
                  <Quote className="w-4 h-4 text-[#8B5CF6]" />
                  Verified Learner Story
                </span>
                <div className="flex items-center gap-2">
                  <DokkhozatraMark className="w-7 h-7" />
                  <span className="text-xs font-semibold text-[#211536]/75">
                    Dokkhozatra · Practical Learning
                  </span>
                </div>
              </div>

              <div className="relative z-10 py-8">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={current.name}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                    className="font-display font-bold text-2xl sm:text-3xl leading-[1.28] text-[#211536]"
                  >
                    “{current.quote}”
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="relative z-10 pt-6 border-t border-[#7541C8]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-lg text-[#211536]">
                    {current.name}
                  </div>
                  <div className="text-sm text-[#211536]/60">{current.role}</div>
                </div>
                <span className="text-xs font-bold px-3.5 py-1.5 bg-[#E9DCFF]/75 text-[#7541C8] rounded-full">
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
