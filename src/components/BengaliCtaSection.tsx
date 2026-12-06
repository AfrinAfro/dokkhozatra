import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Search, Sparkles } from 'lucide-react';
import { COURSES_AND_INITIATIVES } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';
import { ScrollReveal } from './MotionPrimitives';

interface BengaliCtaSectionProps {
  onStartJourney: () => void;
  onSelectCourse: (courseId: string) => void;
}

export default function BengaliCtaSection({
  onStartJourney,
  onSelectCourse,
}: BengaliCtaSectionProps) {
  const [query, setQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) {
      document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const matched = COURSES_AND_INITIATIVES.find(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.keywords.some((k) => q.includes(k) || k.includes(q))
    );
    if (matched) onSelectCourse(matched.id);
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="join" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div
            style={{
              background:
                'linear-gradient(135deg, #211536 0%, #311A5A 52%, #4A268B 100%)',
            }}
            className="relative rounded-[32px] bg-[#211536] text-white p-7 sm:p-12 lg:p-14 shadow-2xl shadow-[#211536]/20 overflow-hidden"
          >
            {/* Subtle Grid Overlay (separate layer so it never overrides the gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dark-purple-grid opacity-70"
            />
            {/* Soft Ambient Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-20 w-80 h-80 rounded-full bg-[#8B5CF6]/35 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#FFCB70]/20 blur-[110px]"
            />

            <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Bengali Copy + Search */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-bn font-bold text-sm px-3.5 py-1 bg-[#FFCB70] text-[#211536] rounded-full">
                    দক্ষযাত্রা
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#B8F2D0]/15 border border-[#B8F2D0]/30 text-[#B8F2D0]">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Certified Learner
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#E9DCFF]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFCB70]" />
                    Skill Verified
                  </span>
                </div>

                <h2 className="font-bn font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-white">
                  হয়ে উঠো{' '}
                  <span className="bg-gradient-to-r from-[#FFCB70] to-[#B8F2D0] bg-clip-text text-transparent">
                    ফিউচার রেডি
                  </span>
                </h2>

                <div className="space-y-3 text-base sm:text-lg text-[#E9DCFF]/85 font-bn leading-relaxed max-w-xl">
                  <p>
                    আজকের বাংলাদেশে আগামী দিনের সফল ক্যারিয়ার গড়তে বাস্তব দক্ষতাই সবচেয়ে
                    গুরুত্বপূর্ণ।
                  </p>
                  <p>
                    দক্ষযাত্রার সাথে শিখুন, বাস্তব অভিজ্ঞতা অর্জন করুন এবং নিজের ভবিষ্যৎকে
                    আত্মবিশ্বাসের সাথে গড়ে তুলুন।
                  </p>
                </div>

                {/* Interactive Program Search */}
                <form onSubmit={handleSearch} className="max-w-xl pt-2">
                  <label htmlFor="program-search" className="sr-only">
                    Search programs
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#E9DCFF]/70 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="program-search"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="আপনি কী শিখতে চান? (e.g., AI, Debate, Design...)"
                        className="w-full pl-11 pr-4 py-3 rounded-full bg-transparent text-white font-bn text-sm sm:text-base placeholder:text-[#E9DCFF]/60 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#FFCB70] text-[#211536] font-display font-bold text-sm hover:bg-white transition-colors cursor-pointer shrink-0"
                    >
                      Find Track
                    </button>
                  </div>
                </form>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onStartJourney}
                    className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-[#7541C8]/40 cursor-pointer"
                  >
                    <span>Start Your Journey</span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#7541C8] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.button>

                  <a
                    href="#features"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white font-display font-semibold text-sm sm:text-base border border-white/20 hover:bg-white/15 transition-colors"
                  >
                    Explore Programs
                  </a>
                </div>
              </div>

              {/* Right Student Visual */}
              <div className="lg:col-span-5 group">
                <div className="p-3 rounded-3xl bg-white/[0.08] border border-white/15 max-w-md mx-auto shadow-2xl">
                  <MediaFrame
                    media={SITE_MEDIA.bengaliCta.learnerPortrait}
                    dark
                    className="rounded-2xl"
                    caption="FUTURE READY · BANGLADESH"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
