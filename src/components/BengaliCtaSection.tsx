import { useState, type FormEvent } from 'react';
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
      const el = document.getElementById('courses');
      el?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const matched = COURSES_AND_INITIATIVES.find(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.keywords.some((k) => q.includes(k) || k.includes(q))
    );
    if (matched) {
      onSelectCourse(matched.id);
    }
    const el = document.getElementById('courses');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="join"
      className="py-20 lg:py-28 bg-[#121212] text-[#FAF9F6] border-b border-[#121212] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Bengali Editorial Copy + Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-bn font-bold text-sm px-3.5 py-1 bg-[#D4FF33] text-[#121212] rounded-full">
                দক্ষযাত্রা
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] px-3 py-1 rounded-full border border-white/25 text-neutral-200">
                <BadgeCheck className="w-3.5 h-3.5 text-[#D4FF33]" />
                Certified Learner
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] px-3 py-1 rounded-full border border-white/25 text-neutral-200">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5C35]" />
                Skill Verified
              </span>
            </div>

            <h2 className="font-bn font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-white">
              হয়ে উঠো <span className="text-[#D4FF33]">ফিউচার রেডি</span>
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-neutral-300 font-bn leading-relaxed max-w-2xl">
              <p>
                আজকের বাংলাদেশে আগামী দিনের সফল ক্যারিয়ার গড়তে বাস্তব দক্ষতাই সবচেয়ে গুরুত্বপূর্ণ।
              </p>
              <p>
                দক্ষযাত্রার সাথে শিখুন, বাস্তব অভিজ্ঞতা অর্জন করুন এবং নিজের ভবিষ্যৎকে আত্মবিশ্বাসের
                সাথে গড়ে তুলুন।
              </p>
            </div>

            {/* Interactive Program Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl pt-2">
              <label htmlFor="program-search" className="sr-only">
                Search programs
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="program-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="আপনি কী শিখতে চান? (e.g., AI, Debate, Design...)"
                    className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white text-[#121212] font-bn text-sm sm:text-base placeholder:text-neutral-500 border border-white focus:outline-none focus:ring-2 focus:ring-[#D4FF33]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-full bg-[#FF5C35] text-white font-display font-bold text-sm hover:bg-[#D4FF33] hover:text-[#121212] transition-colors cursor-pointer shrink-0"
                >
                  Find Track
                </button>
              </div>
            </form>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onStartJourney}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#D4FF33] text-[#121212] font-display font-bold text-sm sm:text-base border border-[#D4FF33] hover:bg-white transition-colors cursor-pointer"
              >
                Start Your Journey
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-transparent text-white font-display font-bold text-sm sm:text-base border border-white/30 hover:border-[#D4FF33] hover:text-[#D4FF33] transition-colors"
              >
                Explore Programs
              </a>
            </div>
          </div>

          {/* Right Learner Cutout / Portrait Frame */}
          <div className="lg:col-span-5 relative">
            <div className="bg-[#1B1B1B] p-3.5 rounded-3xl border border-white/20 ink-shadow-lime max-w-md mx-auto">
              <MediaFrame
                media={SITE_MEDIA.bengaliCta.learnerPortrait}
                dark
                className="rounded-2xl"
                caption="FUTURE READY · BD"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
