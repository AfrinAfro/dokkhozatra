import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';

export default function MomentsMarqueeSection() {
  const rowOne = [...SITE_MEDIA.momentsRowOne, ...SITE_MEDIA.momentsRowOne];
  const rowTwo = [...SITE_MEDIA.momentsRowTwo, ...SITE_MEDIA.momentsRowTwo];

  return (
    <section
      id="moments"
      className="py-20 lg:py-28 bg-[#121212] text-[#FAF9F6] border-b border-[#121212] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block font-mono-spec text-xs uppercase tracking-widest text-[#D4FF33] mb-3">
              // DOKKHOZATRA MOMENTS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.02]">
              Every Moment Creates A Future.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-300 max-w-md">
            Thousands of students, unforgettable experiences, practical learning, and moments that
            shape tomorrow’s leaders.
          </p>
        </div>
      </div>

      {/* Dual-Row Infinite Polaroid Marquee (Pauses on Hover) */}
      <div className="space-y-6 marquee-container">
        {/* Row 1 */}
        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-5 pr-5">
            {rowOne.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-[290px] sm:w-[340px] shrink-0 bg-[#FAF9F6] text-[#121212] p-3 rounded-2xl border border-white/20"
              >
                <MediaFrame
                  media={item}
                  aspectClass="aspect-[4/3]"
                  className="rounded-xl"
                />
                <div className="pt-2.5 px-1 flex items-center justify-between text-xs">
                  <span className="font-display font-bold">{item.caption}</span>
                  <span className="font-mono-spec text-[10px] text-neutral-500">
                    #{String((idx % 4) + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="overflow-hidden">
          <div className="animate-marquee-right gap-5 pr-5">
            {rowTwo.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-[290px] sm:w-[340px] shrink-0 bg-[#1B1B1B] text-[#FAF9F6] p-3 rounded-2xl border border-white/20"
              >
                <MediaFrame
                  media={item}
                  aspectClass="aspect-[4/3]"
                  dark
                  className="rounded-xl"
                />
                <div className="pt-2.5 px-1 flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-[#D4FF33]">{item.caption}</span>
                  <span className="font-mono-spec text-[10px] text-neutral-400">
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
