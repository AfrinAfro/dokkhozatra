import { ArrowUp, ArrowUpRight, Globe, Mail, MessageCircle } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import { DokkhozatraMark } from './Navbar';

interface FooterEditorialProps {
  onNavigateApply: () => void;
  onNavigateHome: (hash?: string) => void;
}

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

export default function FooterEditorial({
  onNavigateApply,
  onNavigateHome,
}: FooterEditorialProps) {
  return (
    <footer id="contact" className="bg-[#FAF9F6] text-[#121212] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <DokkhozatraMark className="w-10 h-10" />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-xl text-[#121212]">
                    {BRAND_INFO.name}
                  </span>
                  <span className="font-bn font-bold text-base text-[#FF5E3A]">
                    {BRAND_INFO.bnName}
                  </span>
                </div>
                <p className="font-bn text-xs font-semibold text-neutral-500">
                  {BRAND_INFO.sloganBn} · {BRAND_INFO.subSloganBn}
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
              {BRAND_INFO.tagline} operating as a non-profit social enterprise—bridging education,
              practical skills, employment, and self-reliance across Bangladesh.
            </p>

            <button
              type="button"
              onClick={onNavigateApply}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-xs hover:bg-[#CCFF00] hover:text-[#121212] border border-[#121212] transition-colors cursor-pointer"
            >
              Join or Partner With Us
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono-spec text-xs font-bold uppercase tracking-widest text-neutral-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-display font-bold">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome(item.href);
                    }}
                    className="text-neutral-700 hover:text-[#FF5E3A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onNavigateApply}
                  className="text-neutral-700 hover:text-[#FF5E3A] transition-colors cursor-pointer"
                >
                  Apply Now (/apply)
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono-spec text-xs font-bold uppercase tracking-widest text-neutral-400">
              Official Contact
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={BRAND_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/10 hover:border-[#121212] hover:bg-[#CCFF00]/30 transition-all"
              >
                <Globe className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-medium">{BRAND_INFO.websiteDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/10 hover:border-[#121212] hover:bg-[#CCFF00]/30 transition-all"
              >
                <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-medium">{BRAND_INFO.email}</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/10 hover:border-[#121212] hover:bg-[#CCFF00]/30 transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-medium">{BRAND_INFO.instagramHandle}</span>
              </a>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/10 hover:border-[#121212] hover:bg-[#CCFF00]/30 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-medium">WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-medium text-[#121212]">
              © {new Date().getFullYear()} Dokkhozatra (দক্ষযাত্রা). All rights reserved.
            </span>
            <span className="hidden sm:inline">•</span>
            <span>{BRAND_INFO.enterpriseNote}</span>
          </div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#home');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/10 bg-white hover:bg-[#121212] hover:text-[#CCFF00] font-mono-spec text-[11px] font-bold transition-colors"
          >
            TOP
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
