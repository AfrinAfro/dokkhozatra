import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import { SITE_MEDIA } from '../data/siteMedia.js';

interface NavbarProps {
  onNavigateApply: () => void;
  onNavigateHome: (hash?: string) => void;
}

export function DokkhozatraMark({ className = 'w-10 h-10' }: { className?: string }) {
  if (SITE_MEDIA.brand.logo.src) {
    return (
      <img
        src={SITE_MEDIA.brand.logo.src}
        alt={SITE_MEDIA.brand.logo.alt}
        className={`${className} rounded-xl object-cover border border-white/20`}
      />
    );
  }
  return (
    <span
      className={`${className} rounded-xl bg-gradient-to-br from-[#8B5CF6] via-[#7541C8] to-[#5B21B6] text-white flex items-center justify-center font-display font-extrabold text-sm tracking-tight shrink-0 shadow-lg shadow-[#7541C8]/40 ring-1 ring-white/25`}
      aria-hidden="true"
    >
      DZ
    </span>
  );
}

export default function Navbar({ onNavigateApply, onNavigateHome }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setOpen(false);
    onNavigateHome(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1D1033]/92 backdrop-blur-xl border-b border-[#A982F0]/20 shadow-[0_10px_35px_-10px_rgba(12,5,28,0.65)] py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Brand Logo + English + Bengali + Tagline */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-3 group"
        >
          <DokkhozatraMark className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white">
                {BRAND_INFO.name}
              </span>
              <span className="font-bn font-bold text-sm sm:text-base text-[#FFCB70]">
                {BRAND_INFO.bnName}
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium text-[#E9DCFF]/75 mt-0.5">
              {BRAND_INFO.sloganEn}.
            </span>
          </div>
        </a>

        {/* Center: Navigation Links with Purple Active Pill */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                  isActive
                    ? 'bg-[#6D28D9]/85 text-white shadow-sm shadow-[#7541C8]/40 ring-1 ring-[#A982F0]/40'
                    : 'text-[#E9DCFF]/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Bright Purple Gradient CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNavigateApply}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#9D6BFF] to-[#A982F0] text-white font-display font-bold text-sm shadow-[0_8px_24px_-6px_rgba(139,92,246,0.75)] hover:shadow-[0_12px_28px_-6px_rgba(169,130,240,0.9)] transition-all cursor-pointer"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 border border-white/20 text-white cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full inset-x-4 mt-2 p-4 rounded-2xl bg-[#211536]/98 backdrop-blur-xl border border-[#A982F0]/25 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="px-4 py-3 rounded-xl text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigateApply();
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#7541C8] to-[#A982F0] text-white font-display font-bold text-sm shadow-lg cursor-pointer"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
