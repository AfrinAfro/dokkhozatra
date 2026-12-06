import { useState, useEffect } from 'react';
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
        className={`${className} rounded-full object-cover border border-black/15`}
      />
    );
  }
  return (
    <span
      className={`${className} rounded-full bg-[#121212] text-[#CCFF00] flex items-center justify-center font-display font-extrabold text-xs tracking-tighter shrink-0 shadow-xs`}
      aria-hidden="true"
    >
      DZ
    </span>
  );
}

export default function Navbar({ onNavigateApply, onNavigateHome }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-all duration-300 px-3 sm:px-4 h-[60px] flex items-center justify-between gap-4 border ${
          scrolled
            ? 'bg-[#FAF9F6]/85 backdrop-blur-xl border-black/12 shadow-[0_12px_40px_-12px_rgba(18,18,18,0.16)]'
            : 'bg-[#FAF9F6]/70 backdrop-blur-lg border-black/10 shadow-[0_8px_30px_-14px_rgba(18,18,18,0.1)]'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('#home');
          }}
          className="flex items-center gap-2.5 pl-1 group"
        >
          <DokkhozatraMark className="w-8 h-8 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6" />
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#121212]">
              {BRAND_INFO.name}
            </span>
            <span className="font-bn font-bold text-xs sm:text-sm text-[#FF5E3A]">
              {BRAND_INFO.bnName}
            </span>
          </div>
        </a>

        {/* Desktop Pill Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(item.href);
              }}
              className="px-3.5 py-1.5 text-[13px] font-medium text-neutral-700 hover:text-[#121212] hover:bg-black/[0.06] rounded-full transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Tactile CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNavigateApply}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-xs tracking-wide hover:bg-[#CCFF00] hover:text-[#121212] border border-[#121212] transition-colors cursor-pointer"
          >
            Get Started
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-9 h-9 rounded-full bg-white/90 border border-black/10 flex items-center justify-center text-[#121212] cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2.5 p-4 rounded-3xl bg-[#FAF9F6]/95 backdrop-blur-xl border border-black/10 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    onNavigateHome(item.href);
                  }}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-black/[0.05] font-display font-bold text-sm text-[#121212] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-spec text-[11px] text-neutral-400">0{idx + 1}</span>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigateApply();
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-sm cursor-pointer"
            >
              Get Started — Apply Now
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
