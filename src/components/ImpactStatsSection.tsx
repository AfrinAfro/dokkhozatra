import { Users, Sparkles, Star } from 'lucide-react';
import { AnimatedCounter, ScrollReveal } from './MotionPrimitives';

const STATS = [
  {
    target: 12,
    suffix: 'k+',
    decimals: 0,
    label: 'Active Learners',
    bn: 'সক্রিয় শিক্ষার্থী',
    icon: Users,
    iconBg: 'bg-[#E9DCFF] text-[#7541C8]',
  },
  {
    target: 150,
    suffix: '+',
    decimals: 0,
    label: 'Industry Mentors',
    bn: 'ইন্ডাস্ট্রি মেন্টর',
    icon: Sparkles,
    iconBg: 'bg-[#B8F2D0]/60 text-[#211536]',
  },
  {
    target: 4.9,
    suffix: '★',
    decimals: 1,
    label: 'Learner Rating',
    bn: 'শিক্ষার্থীদের রেটিং',
    icon: Star,
    iconBg: 'bg-[#FFCB70]/45 text-[#211536]',
  },
];

export default function ImpactStatsSection() {
  return (
    <section
      aria-label="Impact Statistics"
      className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal y={18} className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-white border border-[#7541C8]/12 shadow-[0_20px_50px_-15px_rgba(33,21,54,0.12)] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#7541C8]/10">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-6 sm:p-8 flex items-center gap-4 justify-center sm:justify-start"
              >
                <span
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${stat.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#211536] leading-none">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <div className="text-sm font-semibold text-[#211536]/80 mt-1">{stat.label}</div>
                  <div className="font-bn text-xs text-[#7541C8]">{stat.bn}</div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
