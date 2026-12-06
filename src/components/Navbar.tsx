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
        className={`${className} rounded-xl object-cover border border-[#7541C8]/25`}
      />
    );
  }
  return (
    <span
      className={`${className} rounded-xl bg-gradient-to-br from-[#7541C8] to-[#211536] text-white flex items-center justify-center font-display font-extrabold text-xs tracking-tight shrink-0 shadow-md shadow-[#7541C8]/25 ring-1 ring-white/20`}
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
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/88 backdrop-blur-xl border-b border-[#7541C8]/12 shadow-[0_8px_30px_-12px_rgba(33,21,54,0.12)] py-3'
          : 'bg-[#211536]/30 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('#home');
          }}
          className="flex items-center gap-2.5 group"
        >
          <DokkhozatraMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-1.5">
              <span
                className={`font-display font-extrabold text-lg tracking-tight transition-colors ${
                  scrolled ? 'text-[#211536]' : 'text-white'
                }`}
              >
                {BRAND_INFO.name}
              </span>
              <span
                className={`font-bn font-bold text-sm transition-colors ${
                  scrolled ? 'text-[#7541C8]' : 'text-[#FFCB70]'
                }`}
              >
                {BRAND_INFO.bnName}
              </span>
            </div>
            <span
              className={`text-[10px] font-medium tracking-wide mt-0.5 transition-colors ${
                scrolled ? 'text-[#211536]/55' : 'text-[#E9DCFF]/75'
              }`}
            >
              Practical Learning System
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
              className={`px-3.5 py-2 text-sm font-semibold rounded-full transition-colors ${
                scrolled
                  ? 'text-[#211536]/75 hover:text-[#7541C8] hover:bg-[#F8F5FC]'
                  : 'text-[#E9DCFF]/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Button */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNavigateApply}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-sm shadow-lg shadow-[#7541C8]/30 hover:shadow-[#8B5CF6]/45 transition-shadow cursor-pointer"
          >
            Get Started
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </motion.button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
              scrolled
                ? 'bg-[#F8F5FC] border-[#7541C8]/15 text-[#211536]'
                : 'bg-white/10 border-white/15 text-white'
            }`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full inset-x-4 mt-2 p-4 rounded-2xl bg-white/98 backdrop-blur-xl border border-[#7541C8]/15 shadow-2xl shadow-[#211536]/15"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    onNavigateHome(item.href);
                  }}
                  className="px-4 py-3 rounded-xl text-sm font-bold text-[#211536] hover:bg-[#F8F5FC] hover:text-[#7541C8] transition-colors"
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
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#7541C8] to-[#8B5CF6] text-white font-display font-bold text-sm shadow-md shadow-[#7541C8]/25 cursor-pointer"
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
