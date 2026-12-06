import { ArrowUp, Globe, Mail } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';
import { BrandMark } from './Navbar';

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#070D15] text-slate-300 border-t border-slate-800/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="w-10 h-10" />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-xl text-white">{BRAND.name}</span>
                  <span className="font-bn font-semibold text-base text-emerald-400">
                    {BRAND.bnName}
                  </span>
                </div>
                <p className="font-bn text-xs text-slate-400">{BRAND.sloganBn}</p>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Bangladesh’s first Practical Learning Education System operating as a non-profit
              social enterprise—turning education into practical skills, dignified employment, and
              self-reliance.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Non-Profit Social Enterprise • Bangladesh
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Official Contact
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={BRAND.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 hover:text-white transition-all"
              >
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{BRAND.websiteDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-rose-500/40 hover:text-white transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Dokkhozatra (দক্ষযাত্রা). All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="font-bn text-slate-400">
              {BRAND.subSloganBn} | {BRAND.subSloganEn}
            </span>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 text-slate-300 transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
