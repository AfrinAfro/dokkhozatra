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
      className={`${className} rounded-xl bg-gradient-to-br from-[#7541C8] to-[#211536] text-white flex items-center justify-center font-display font-extrabold text-xs tracking-tight shrink-0 shadow-sm`}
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
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white/96 backdrop-blur-md border-b border-[#7541C8]/15 transition-all duration-200 ${
        scrolled ? 'py-3 shadow-[0_8px_28px_-12px_rgba(33,21,54,0.16)]' : 'py-3.5 shadow-xs'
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
              <span className="font-display font-extrabold text-lg tracking-tight text-[#211536]">
                {BRAND_INFO.name}
              </span>
              <span className="font-bn font-bold text-sm text-[#7541C8]">
                {BRAND_INFO.bnName}
              </span>
            </div>
            <span className="text-[10px] font-medium tracking-wide mt-0.5 text-[#211536]/65">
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
              className="px-3.5 py-2 text-sm font-semibold text-[#211536] hover:text-[#7541C8] hover:bg-[#F8F5FC] rounded-full transition-colors"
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
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7541C8] hover:bg-[#6231B0] text-white font-display font-bold text-sm shadow-md shadow-[#7541C8]/25 transition-colors cursor-pointer"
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
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-[#F8F5FC] border border-[#7541C8]/20 text-[#211536] cursor-pointer"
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
            className="lg:hidden absolute top-full inset-x-4 mt-2 p-4 rounded-2xl bg-white border border-[#7541C8]/15 shadow-2xl shadow-[#211536]/15"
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
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#7541C8] text-white font-display font-bold text-sm shadow-md cursor-pointer"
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
