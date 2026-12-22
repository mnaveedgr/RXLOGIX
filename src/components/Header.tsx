import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/rxlogixData';
import RxLogixLogo from './RxLogixLogo';

interface HeaderProps {
  lang: Language;
  onRequestDemo: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ lang, onRequestDemo, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'platform', label: UI_COPY.nav.platform[lang] },
    { id: 'modules', label: UI_COPY.nav.modules[lang] },
    { id: 'pvone-ai', label: UI_COPY.nav.pvone[lang] },
    { id: 'interact', label: UI_COPY.nav.interact[lang] },
    { id: 'company', label: UI_COPY.nav.company[lang] },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 bg-white/97 backdrop-blur-md border-b text-[#002250] ${
        scrolled ? 'border-[#D8E1EC] shadow-[0_2px_12px_rgba(0,34,80,0.06)]' : 'border-[#E6ECF3]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official RxLogix Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="RxLogix — Unified Safety Platform"
          className="inline-flex items-center shrink-0 focus-visible:rounded"
        >
          <RxLogixLogo heightClass="h-9 sm:h-10" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-sm font-semibold text-[#002250]/85 hover:text-[#002250] whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#FA7C19] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestDemo}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 bg-[#FA7C19] text-[#00183B] hover:bg-[#E06608] hover:text-white"
          >
            {UI_COPY.nav.requestDemo[lang]}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#002250] hover:bg-[#F4F7FB] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#D8E1EC] text-[#002250] shadow-lg">
          <nav className="px-6 py-4 flex flex-col divide-y divide-[#EEF2F7]">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="py-3.5 text-base font-semibold text-[#002250] hover:text-[#C45100] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 pb-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestDemo();
                }}
                className="w-full py-3 px-5 bg-[#FA7C19] text-[#00183B] font-semibold rounded-md hover:bg-[#E06608] hover:text-white transition-colors"
              >
                {UI_COPY.nav.requestDemo[lang]}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
