import { Camera } from 'lucide-react';
import { SITE_MEDIA } from '../data/siteMedia.js';
import MediaFrame from './MediaFrame';
import { ScrollReveal } from './MotionPrimitives';

export default function MomentsMarqueeSection() {
  const rowOne = [...SITE_MEDIA.momentsRowOne, ...SITE_MEDIA.momentsRowOne];
  const rowTwo = [...SITE_MEDIA.momentsRowTwo, ...SITE_MEDIA.momentsRowTwo];

  return (
    <section id="moments" className="py-20 lg:py-28 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E9DCFF]/75 text-[#7541C8] text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" />
              Dokkhozatra Moments
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
              Every Moment Creates A Future.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#211536]/65 max-w-md">
            Thousands of students, unforgettable experiences, practical learning, and moments that
            shape tomorrow’s leaders.
          </p>
        </ScrollReveal>
      </div>

      {/* 3D Perspective Multi-Row Photo Wall (Inspired by Programming Hero 00:44–00:45) */}
      <div style={{ perspective: '1300px' }} className="marquee-container">
        <div className="space-y-5 transition-transform duration-700 ease-out lg:[transform:rotateX(3deg)_rotateY(-4deg)] lg:hover:[transform:rotateX(0deg)_rotateY(0deg)]">
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-5 pr-5">
              {rowOne.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="group w-[290px] sm:w-[350px] shrink-0 bg-[#F8F5FC] p-3 rounded-3xl border border-[#7541C8]/15 shadow-md hover:shadow-xl hover:border-[#7541C8]/40 transition-all"
                >
                  <MediaFrame
                    media={item}
                    aspectClass="aspect-[4/3]"
                    className="rounded-2xl"
                  />
                  <div className="pt-3 px-1.5 flex items-center justify-between text-xs">
                    <span className="font-display font-bold text-[#211536]">{item.caption}</span>
                    <span className="font-mono-spec text-[11px] font-semibold text-[#7541C8]">
                      0{(idx % 4) + 1}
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
                  className="group w-[290px] sm:w-[350px] shrink-0 bg-[#F8F5FC] p-3 rounded-3xl border border-[#7541C8]/15 shadow-md hover:shadow-xl hover:border-[#7541C8]/40 transition-all"
                >
                  <MediaFrame
                    media={item}
                    aspectClass="aspect-[4/3]"
                    className="rounded-2xl"
                  />
                  <div className="pt-3 px-1.5 flex items-center justify-between text-xs">
                    <span className="font-display font-bold text-[#211536]">{item.caption}</span>
                    <span className="font-mono-spec text-[11px] font-semibold text-[#7541C8]">
                      0{(idx % 4) + 5}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
