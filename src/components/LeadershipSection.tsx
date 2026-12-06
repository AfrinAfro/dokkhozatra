import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Globe, Sparkles } from 'lucide-react';
import { BRAND_INFO, LEADERSHIP_TEAM, LEADERSHIP_VALUES } from '../data/siteContent';
import MediaFrame from './MediaFrame';
import { ScrollReveal, EASE_PREMIUM } from './MotionPrimitives';

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-28 bg-[#F8F5FC] bg-purple-dots border-y border-[#7541C8]/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="grid lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#7541C8] border border-[#7541C8]/15 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Leadership Team
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#211536] leading-[1.08]">
              Meet The Visionaries Behind Dokkhozatra.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#211536]/70 leading-relaxed border-l-2 border-[#7541C8]/30 pl-5">
              The minds shaping the future of skill development, innovation, leadership, and youth
              empowerment across Bangladesh and beyond.
            </p>
          </div>
        </ScrollReveal>

        {/* Even 4-Column Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_PREMIUM }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-white border border-[#7541C8]/12 shadow-sm hover:shadow-xl hover:shadow-[#7541C8]/12 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="p-3 relative">
                  <MediaFrame media={member.media} className="rounded-2xl" />
                  <span className="absolute top-5 right-5 font-mono-spec text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#211536] text-[#FFCB70] shadow-sm">
                    {member.badge}
                  </span>
                  <span className="absolute top-5 left-5 font-mono-spec text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#7541C8] border border-[#7541C8]/15">
                    {member.index}
                  </span>
                </div>

                <div className="px-5 pt-2 pb-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7541C8]">
                    {member.focus}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#211536] mt-1 leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#211536]/60 mt-0.5">{member.role}</p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#7541C8]/10 flex items-center justify-between bg-[#F8F5FC]/60">
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    aria-label={`Email ${member.name}`}
                    className="w-8 h-8 rounded-full border border-[#7541C8]/15 bg-white text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BRAND_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} website`}
                    className="w-8 h-8 rounded-full border border-[#7541C8]/15 bg-white text-[#211536] hover:bg-[#7541C8] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                  </a>
                </div>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7541C8] hover:text-[#211536] transition-colors"
                >
                  Connect <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Value Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {LEADERSHIP_VALUES.map((val, i) => (
            <span
              key={val}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                i === 0
                  ? 'bg-[#7541C8] text-white border-[#7541C8] shadow-sm'
                  : 'bg-white text-[#211536] border-[#7541C8]/15'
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
