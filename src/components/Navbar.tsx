import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';

interface NavbarProps {
  onNavigateApply: () => void;
  onNavigateHome: (hash?: string) => void;
}

export function DokkhozatraMark({ className = 'w-9 h-9' }: { className?: string }) {
  if (SITE_MEDIA.brand.logo.src) {
    return (
      <img
        src={SITE_MEDIA.brand.logo.src}
        alt={SITE_MEDIA.brand.logo.alt}
        className={`${className} rounded-full object-cover border border-[#121212]`}
      />
    );
  }
  return (
    <span
      className={`${className} rounded-full bg-[#121212] text-[#D4FF33] border border-[#121212] flex items-center justify-center font-display font-extrabold text-sm tracking-tighter shrink-0`}
      aria-hidden="true"
    >
      DZ
    </span>
  );
}

export default function Navbar({ onNavigateApply, onNavigateHome }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#121212]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('#home');
          }}
          className="flex items-center gap-3 group"
        >
          <DokkhozatraMark className="w-9 h-9 transition-transform duration-200 group-hover:-rotate-6" />
          <div className="leading-none">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#121212]">
                {BRAND_INFO.name}
              </span>
              <span className="font-bn font-bold text-sm text-[#FF5C35]">
                {BRAND_INFO.bnName}
              </span>
            </div>
            <span className="hidden sm:block font-mono-spec text-[10px] uppercase tracking-wider text-neutral-600 mt-0.5">
              Practical Learning System · BD
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(item.href);
              }}
              className="px-4 py-2 text-sm font-medium text-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6] rounded-full transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onNavigateApply}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D4FF33] text-[#121212] font-display font-bold text-sm border border-[#121212] ink-shadow-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#121212] hover:text-[#D4FF33] active:translate-x-0 active:translate-y-0 transition-all cursor-pointer"
          >
            Get Started
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full border border-[#121212] bg-white flex items-center justify-center text-[#121212] ink-shadow-sm cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-[#FAF9F6] border-t border-[#121212]"
          >
            <div className="px-4 py-5 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    onNavigateHome(item.href);
                  }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl border border-[#121212]/15 bg-white font-display font-bold text-base text-[#121212]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-spec text-xs text-neutral-400">0{idx + 1}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigateApply();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#D4FF33] text-[#121212] font-display font-bold text-sm border border-[#121212] ink-shadow-sm cursor-pointer"
              >
                Get Started — Apply Now
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
