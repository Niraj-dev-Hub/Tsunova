import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import WhatsAppIcon from './WhatsAppIcon';
import TsunovaMark from './TsunovaMark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          aria-label="Tsunova IT Solutions home"
          className="inline-flex items-center gap-2.5 font-[var(--font-display)] text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          <TsunovaMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="text-sm sm:text-base font-bold tracking-[-0.035em]">TSUNOVA</span>
            <span className="mt-1 text-[8px] sm:text-[9px] font-medium tracking-[0.18em] text-[#666666]">
              IT SOLUTIONS
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {siteConfig.navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                  isActive ? 'text-[#111111]' : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#496FE4] via-[#7656D9] to-[#9A55C9]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Primary WhatsApp Let's Talk CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Let's Talk on WhatsApp"
            className="rgb-primary-button hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-md shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6658D6]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E5E5E5] text-[#111111] hover:bg-[#F7F7F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-b border-[#E5E5E5]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-[1200px] mx-auto px-5 py-5 flex flex-col gap-1"
            >
              {siteConfig.navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-3 text-base font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-[#111111] text-white'
                        : 'text-[#111111] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#E5E5E5]">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rgb-primary-button w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Let&apos;s Talk on WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
