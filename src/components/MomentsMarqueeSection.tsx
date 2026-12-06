import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

export default function MomentsMarqueeSection() {
  const rowOne = [...SITE_MEDIA.momentsRowOne, ...SITE_MEDIA.momentsRowOne];
  const rowTwo = [...SITE_MEDIA.momentsRowTwo, ...SITE_MEDIA.momentsRowTwo];

  return (
    <section
      id="moments"
      className="py-20 lg:py-28 bg-[#121212] text-[#FAF9F6] border-b border-white/10 overflow-hidden relative scroll-mt-20 bg-dark-dots"
    >
      {/* Ambient Soft Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#CCFF00]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#FF5E3A]/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block font-mono-spec text-xs uppercase tracking-widest text-[#CCFF00] mb-3">
              // Dokkhozatra Moments
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.03]">
              Every Moment Creates A Future.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Thousands of students, unforgettable experiences, practical learning, and moments that
            shape tomorrow’s leaders.
          </p>
        </div>
      </div>

      {/* Dual-Row Infinite Editorial Gallery Marquee (Pauses on Hover) */}
      <div className="relative space-y-5 marquee-container">
        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-5 pr-5">
            {rowOne.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="group w-[300px] sm:w-[350px] shrink-0 bg-white/[0.05] backdrop-blur-md p-3 rounded-[24px] border border-white/10 hover:border-[#CCFF00]/40 transition-colors"
              >
                <MediaFrame
                  media={item}
                  aspectClass="aspect-[4/3]"
                  dark
                  className="rounded-[16px]"
                />
                <div className="pt-3 px-1.5 flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-white">{item.caption}</span>
                  <span className="font-mono-spec text-[10px] text-[#CCFF00]">
                    #{String((idx % 4) + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right gap-5 pr-5">
            {rowTwo.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="group w-[300px] sm:w-[350px] shrink-0 bg-white/[0.04] backdrop-blur-md p-3 rounded-[24px] border border-white/10 hover:border-[#FF5E3A]/40 transition-colors"
              >
                <MediaFrame
                  media={item}
                  aspectClass="aspect-[4/3]"
                  dark
                  className="rounded-[16px]"
                />
                <div className="pt-3 px-1.5 flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-neutral-200">{item.caption}</span>
                  <span className="font-mono-spec text-[10px] text-[#FF5E3A]">
                    #{String((idx % 4) + 5).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
