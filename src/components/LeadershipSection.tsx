import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Globe } from 'lucide-react';
import { BRAND_INFO, LEADERSHIP_TEAM, LEADERSHIP_VALUES } from '../data/siteContent';
import MediaFrame from './MediaFrame';

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-[#121212] scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="inline-block font-mono-spec text-xs uppercase tracking-widest bg-[#121212] text-[#D4FF33] px-3 py-1 mb-4">
              ✦ Leadership Team
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#121212] leading-[1.03]">
              Meet The Visionaries Behind Dokkhozatra.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed border-l-2 border-[#121212] pl-4">
              The minds shaping the future of skill development, innovation, leadership, and youth
              empowerment across Bangladesh and beyond.
            </p>
          </div>
        </div>

        {/* Staggered Broken-Grid Roster */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:pb-12">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -6 }}
              className={`bg-white border border-[#121212] ink-shadow rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow ${member.offsetClass}`}
            >
              <div>
                {/* Top Index Bar */}
                <div className="px-4 py-3 border-b border-[#121212] flex items-center justify-between bg-[#FAF9F6]">
                  <span className="font-mono-spec text-xs font-bold text-[#121212]">
                    {member.index} //
                  </span>
                  <span
                    className={`font-mono-spec text-[11px] font-bold uppercase px-2.5 py-0.5 border border-[#121212] rounded-full ${member.accentBg}`}
                  >
                    {member.badge}
                  </span>
                </div>

                {/* Portrait Slot */}
                <div className="p-3">
                  <MediaFrame media={member.media} className="rounded-xl" />
                </div>

                {/* Info */}
                <div className="px-5 pt-2 pb-5">
                  <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#FF5C35] font-semibold">
                    {member.focus}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-[#121212] mt-1 leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-0.5">{member.role}</p>
                </div>
              </div>

              {/* Minimal Social Row */}
              <div className="px-5 py-3 border-t border-[#121212]/15 flex items-center gap-2 bg-[#FAF9F6]">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  aria-label={`Email ${member.name}`}
                  className="w-8 h-8 rounded-full border border-[#121212] bg-white hover:bg-[#D4FF33] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} social profile`}
                  className="w-8 h-8 rounded-full border border-[#121212] bg-white hover:bg-[#D4FF33] flex items-center justify-center transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BRAND_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} website`}
                  className="w-8 h-8 rounded-full border border-[#121212] bg-white hover:bg-[#D4FF33] flex items-center justify-center transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom 4 Value Pills */}
        <div className="mt-12 pt-8 border-t border-[#121212]/20 flex flex-wrap items-center justify-center gap-3">
          {LEADERSHIP_VALUES.map((val, i) => (
            <span
              key={val}
              className={`px-4 py-2 rounded-full border border-[#121212] font-display font-bold text-xs sm:text-sm ink-shadow-sm ${
                i % 2 === 0 ? 'bg-white text-[#121212]' : 'bg-[#D4FF33] text-[#121212]'
              }`}
            >
              {val}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
