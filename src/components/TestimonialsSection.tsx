import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';
import { DokkhozatraMark } from './Navbar';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  const current = TESTIMONIALS[active];
  const prevItem = TESTIMONIALS[prevIdx];
  const nextItem = TESTIMONIALS[nextIdx];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#F8F5FC] bg-purple-dots border-t border-[#7541C8]/12 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#7541C8] border border-[#7541C8]/15 text-xs font-bold uppercase tracking-wider mb-3">
            Stories Behind the Success
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
            Loved by Learners.
          </h2>
          <p className="text-sm sm:text-base text-[#211536]/65 mt-3 leading-relaxed">
            Thousands of learners have transformed their careers through practical learning,
            mentorship, and real-world projects with Dokkhozatra.
          </p>
        </ScrollReveal>

        {/* 3D Coverflow Testimonial Carousel (Inspired by Programming Hero 00:47) */}
        <div
          style={{ perspective: '1400px' }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
        >
          {/* Left Side Perspective Card (Desktop) */}
          <motion.button
            type="button"
            onClick={() => setActive(prevIdx)}
            whileHover={{ scale: 0.95 }}
            style={{ transform: 'rotateY(18deg) scale(0.9)' }}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left p-6 rounded-3xl bg-white/80 border border-[#7541C8]/15 shadow-md opacity-70 hover:opacity-95 transition-opacity min-h-[290px] cursor-pointer"
          >
            <Quote className="w-6 h-6 text-[#A982F0]" />
            <p className="text-sm font-medium text-[#211536]/80 line-clamp-4 leading-relaxed">
              “{prevItem.quote}”
            </p>
            <div className="pt-4 border-t border-[#7541C8]/10">
              <div className="font-display font-bold text-sm text-[#211536]">{prevItem.name}</div>
              <div className="text-xs text-[#211536]/55">{prevItem.role}</div>
            </div>
          </motion.button>

          {/* Center Active Foreground Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#7541C8]/25 shadow-[0_28px_70px_-20px_rgba(33,21,54,0.2)] p-7 sm:p-10 min-h-[340px] flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#E9DCFF]/80 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 pb-5 border-b border-[#7541C8]/10">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7541C8]">
                  <Quote className="w-4 h-4 text-[#8B5CF6]" />
                  Verified Learner Story
                </span>
                <div className="flex items-center gap-2">
                  <DokkhozatraMark className="w-7 h-7" />
                  <span className="text-xs font-semibold text-[#211536]/75">Dokkhozatra</span>
                </div>
              </div>

              <div className="relative z-10 py-7">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={current.name}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                    className="font-display font-bold text-xl sm:text-2xl leading-[1.32] text-[#211536]"
                  >
                    “{current.quote}”
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="relative z-10 pt-5 border-t border-[#7541C8]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-sm flex items-center justify-center">
                    {current.initials}
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-base text-[#211536]">
                      {current.name}
                    </div>
                    <div className="text-xs text-[#211536]/60">{current.role}</div>
                  </div>
                </div>
                <span className="text-xs font-bold px-3.5 py-1.5 bg-[#E9DCFF]/80 text-[#7541C8] rounded-full">
                  {current.track}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Perspective Card (Desktop) */}
          <motion.button
            type="button"
            onClick={() => setActive(nextIdx)}
            whileHover={{ scale: 0.95 }}
            style={{ transform: 'rotateY(-18deg) scale(0.9)' }}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left p-6 rounded-3xl bg-white/80 border border-[#7541C8]/15 shadow-md opacity-70 hover:opacity-95 transition-opacity min-h-[290px] cursor-pointer"
          >
            <Quote className="w-6 h-6 text-[#A982F0]" />
            <p className="text-sm font-medium text-[#211536]/80 line-clamp-4 leading-relaxed">
              “{nextItem.quote}”
            </p>
            <div className="pt-4 border-t border-[#7541C8]/10">
              <div className="font-display font-bold text-sm text-[#211536]">{nextItem.name}</div>
              <div className="text-xs text-[#211536]/55">{nextItem.role}</div>
            </div>
          </motion.button>
        </div>

        {/* Navigation Arrows & Learner Pills */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActive(prevIdx)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white border border-[#7541C8]/20 text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActive(nextIdx)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white border border-[#7541C8]/20 text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setActive(i)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  i === active
                    ? 'bg-[#7541C8] text-white shadow-sm'
                    : 'bg-white text-[#211536]/70 border border-[#7541C8]/15 hover:border-[#7541C8]/40'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
