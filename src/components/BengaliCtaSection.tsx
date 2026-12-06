import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, Search, Sparkles } from 'lucide-react';
import { COURSES_AND_INITIATIVES } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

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
    <section
      id="join"
      className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-black/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-[#121212] text-[#FAF9F6] p-7 sm:p-12 lg:p-14 border border-white/10 shadow-2xl overflow-hidden bg-dark-dots">
          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-20 w-80 h-80 rounded-full bg-[#CCFF00]/18 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-10 w-80 h-80 rounded-full bg-[#FF5E3A]/18 blur-[110px]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Bengali Editorial Copy + Search */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-bn font-bold text-sm px-3.5 py-1 bg-[#CCFF00] text-[#121212] rounded-full">
                  দক্ষযাত্রা
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-neutral-200">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#CCFF00]" />
                  Certified Learner
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-neutral-200">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5E3A]" />
                  Skill Verified
                </span>
              </div>

              <h2 className="font-bn font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white">
                হয়ে উঠো <span className="text-[#CCFF00]">ফিউচার রেডি</span>
              </h2>

              <div className="space-y-3 text-base sm:text-lg text-neutral-300 font-bn leading-relaxed max-w-xl">
                <p>
                  আজকের বাংলাদেশে আগামী দিনের সফল ক্যারিয়ার গড়তে বাস্তব দক্ষতাই সবচেয়ে
                  গুরুত্বপূর্ণ।
                </p>
                <p>
                  দক্ষযাত্রার সাথে শিখুন, বাস্তব অভিজ্ঞতা অর্জন করুন এবং নিজের ভবিষ্যৎকে
                  আত্মবিশ্বাসের সাথে গড়ে তুলুন।
                </p>
              </div>

              {/* Interactive Program Search Bar */}
              <form onSubmit={handleSearch} className="max-w-xl pt-2">
                <label htmlFor="program-search" className="sr-only">
                  Search programs
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      id="program-search"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="আপনি কী শিখতে চান? (e.g., AI, Debate, Design...)"
                      className="w-full pl-11 pr-4 py-3 rounded-full bg-transparent text-white font-bn text-sm sm:text-base placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#FF5E3A] text-white font-display font-bold text-sm hover:bg-[#CCFF00] hover:text-[#121212] transition-colors cursor-pointer shrink-0"
                  >
                    Find Track
                  </button>
                </div>
              </form>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onStartJourney}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#CCFF00] text-[#121212] font-display font-bold text-sm sm:text-base hover:bg-white transition-colors cursor-pointer"
                >
                  Start Your Journey
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/[0.06] text-white font-display font-bold text-sm sm:text-base border border-white/15 hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
                >
                  Explore Programs
                </a>
              </div>
            </div>

            {/* Right Learner Portrait Slot */}
            <div className="lg:col-span-5 group">
              <div className="p-3 rounded-[26px] bg-white/[0.05] border border-white/15 max-w-md mx-auto">
                <MediaFrame
                  media={SITE_MEDIA.bengaliCta.learnerPortrait}
                  dark
                  className="rounded-[18px]"
                  caption="FUTURE READY · BD"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
