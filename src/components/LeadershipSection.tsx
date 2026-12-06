import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Globe } from 'lucide-react';
import { BRAND_INFO, LEADERSHIP_TEAM, LEADERSHIP_VALUES } from '../data/siteContent';
import MediaFrame from './MediaFrame';

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-24 bg-[#F4F1EA]/65 border-b border-black/[0.12] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono-spec text-xs uppercase tracking-widest text-[#FF5E3A] font-semibold mb-3">
              Leadership Team
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#121212] leading-[1.08]">
              Meet The Visionaries Behind Dokkhozatra.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed border-l border-black/[0.12] pl-5">
              The minds shaping the future of skill development, innovation, leadership, and youth
              empowerment across Bangladesh and beyond.
            </p>
          </div>
        </div>

        {/* Evenly Aligned 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl bg-white border border-black/[0.12] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="p-3 relative">
                  <MediaFrame media={member.media} className="rounded-2xl" />
                  <span
                    className={`absolute top-5 right-5 font-mono-spec text-[11px] font-bold uppercase px-2.5 py-1 rounded-full border border-black/[0.12] shadow-sm ${member.accent}`}
                  >
                    {member.badge}
                  </span>
                  <span className="absolute top-5 left-5 font-mono-spec text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#121212] border border-black/[0.12]">
                    {member.index}
                  </span>
                </div>

                <div className="px-5 pt-2 pb-5">
                  <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#FF5E3A] font-semibold">
                    {member.focus}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#121212] mt-1 leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-0.5">{member.role}</p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-black/[0.08] flex items-center justify-between bg-[#FAF9F6]/60">
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    aria-label={`Email ${member.name}`}
                    className="w-8 h-8 rounded-full border border-black/[0.12] bg-white hover:bg-[#121212] hover:text-[#CCFF00] flex items-center justify-center transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BRAND_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} website`}
                    className="w-8 h-8 rounded-full border border-black/[0.12] bg-white hover:bg-[#121212] hover:text-[#CCFF00] flex items-center justify-center transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                  </a>
                </div>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-spec text-[11px] font-semibold text-neutral-500 group-hover:text-[#121212] transition-colors"
                >
                  Connect <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sleek Uniform Value Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {LEADERSHIP_VALUES.map((val, i) => (
            <span
              key={val}
              className={`px-4 py-2 rounded-full border border-black/[0.12] font-display font-semibold text-xs sm:text-sm shadow-sm ${
                i === 0 ? 'bg-[#121212] text-[#CCFF00]' : 'bg-white text-[#121212]'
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
