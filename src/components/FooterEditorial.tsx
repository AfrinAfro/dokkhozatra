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
    <footer
      id="contact"
      className="bg-[#211536] text-[#E9DCFF] border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <DokkhozatraMark className="w-10 h-10" />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-xl text-white">
                    {BRAND_INFO.name}
                  </span>
                  <span className="font-bn font-bold text-base text-[#FFCB70]">
                    {BRAND_INFO.bnName}
                  </span>
                </div>
                <p className="font-bn text-xs font-medium text-[#E9DCFF]/75">
                  {BRAND_INFO.sloganBn} · {BRAND_INFO.subSloganBn}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#E9DCFF]/75 leading-relaxed max-w-md">
              {BRAND_INFO.tagline} operating as a non-profit social enterprise—bridging education,
              practical skills, employment, and self-reliance across Bangladesh.
            </p>

            <button
              type="button"
              onClick={onNavigateApply}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-xs shadow-lg shadow-[#7541C8]/30 hover:opacity-95 transition-opacity cursor-pointer"
            >
              Join or Partner With Us
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#A982F0]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome(item.href);
                    }}
                    className="text-[#E9DCFF]/80 hover:text-[#FFCB70] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onNavigateApply}
                  className="text-[#E9DCFF]/80 hover:text-[#FFCB70] transition-colors cursor-pointer"
                >
                  Apply Now (/apply)
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#A982F0]">
              Official Contact
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={BRAND_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#A982F0]/50 hover:text-white transition-all"
              >
                <Globe className="w-4 h-4 text-[#A982F0] shrink-0" />
                <span className="font-medium">{BRAND_INFO.websiteDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#A982F0]/50 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 text-[#A982F0] shrink-0" />
                <span className="font-medium">{BRAND_INFO.email}</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#FFCB70]/50 hover:text-white transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-[#FFCB70] shrink-0" />
                <span className="font-medium">{BRAND_INFO.instagramHandle}</span>
              </a>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#B8F2D0]/50 hover:text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#B8F2D0] shrink-0" />
                <span className="font-medium">WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DCFF]/60">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-medium text-white">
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-[#7541C8] hover:text-white font-semibold text-[11px] transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
