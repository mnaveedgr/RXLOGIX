import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Search,
  Globe,
} from 'lucide-react';
import {
  HERO_SLIDES,
  PROOF_METRICS,
  UI_COPY,
  Language,
} from '../data/rxlogixData';

interface HeroSliderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenSearch: () => void;
  onRequestDemo: () => void;
  onNavigate: (sectionId: string) => void;
  onPlayRecording: (recordingId: string) => void;
}

const SLIDE_DURATION_MS = 7000;

export default function HeroSlider({
  lang,
  onChangeLang,
  onOpenSearch,
  onRequestDemo,
  onNavigate,
  onPlayRecording,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex(((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const activeSlide = HERO_SLIDES[activeIndex];

  const handlePrimaryAction = () => {
    if (activeSlide.primaryAction === 'demo') {
      onRequestDemo();
    } else if (activeSlide.primaryAction === 'pvone') {
      onNavigate('pvone-ai');
    } else if (activeSlide.primaryAction === 'modules') {
      onNavigate('modules');
    } else {
      onNavigate('value');
    }
  };

  return (
    <section id="home" className="relative bg-[#002250] text-white overflow-hidden">
      {/* Slider Viewport */}
      <div
        className="relative min-h-[600px] lg:min-h-[680px] flex flex-col justify-between pt-20 pb-0"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 50) {
            if (delta < 0) handleNext();
            else handlePrev();
          }
        }}
      >
        {/* Background Slides */}
        <div className="absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const hasErr = imageErrors[slide.id];
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {!hasErr ? (
                  <img
                    src={slide.image}
                    alt={slide.alt[lang]}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrors((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`w-full h-full object-cover object-center ${
                      isActive && !isPaused ? 'animate-ken-burns' : ''
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#001533] via-[#002250] to-[#003578]" />
                )}

                {/* Measured contrast scrim ensuring crisp 4.5:1+ legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#001635]/95 via-[#002250]/78 to-[#002250]/28" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001533]/88 via-transparent to-[#001533]/35" />
              </div>
            );
          })}
        </div>

        {/* Foreground Slide Content */}
        <div className="relative z-20 max-w-[1280px] w-full mx-auto px-6 lg:px-10 flex-1 flex items-center py-12 lg:py-16">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div key={`${activeSlide.id}-${lang}`} className="lg:col-span-8 animate-fade-slide-up">
              <p className="text-sm font-semibold tracking-wide text-[#FA7C19] mb-4">
                {activeSlide.kicker[lang]}
              </p>

              <h1
                className="font-display font-bold text-white tracking-[-0.025em] leading-[1.08] max-w-3xl"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.85rem)' }}
              >
                {activeSlide.headline[lang]}
              </h1>

              <p className="mt-5 text-base lg:text-lg text-white/82 leading-relaxed max-w-2xl">
                {activeSlide.subtitle[lang]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{activeSlide.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onPlayRecording(activeSlide.recordingId)}
                  className="inline-flex items-center gap-2.5 px-4 py-3 text-white/90 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 group"
                >
                  <span className="w-9 h-9 rounded-full border border-[#FA7C19]/70 group-hover:border-[#FA7C19] group-hover:bg-[#FA7C19]/20 flex items-center justify-center transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-[#FA7C19]" />
                  </span>
                  <span>{activeSlide.secondaryCta[lang]}</span>
                </button>
              </div>
            </div>

            {/* Subtle right-aligned quantitative highlight */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="border-t border-white/25 pt-4 min-w-[190px] text-right">
                <div className="font-mono tabular-nums text-4xl font-semibold text-white tracking-tight">
                  {activeSlide.metricValue}
                </div>
                <div className="mt-1 text-sm text-white/75">
                  {activeSlide.metricLabel[lang]}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls & Launch Utility Dock (Search + EN/JP) */}
        <div className="relative z-20 border-t border-white/12 bg-[#001533]/80 backdrop-blur-md">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
            {/* Slide Selector Tabs */}
            <div className="flex items-center gap-5 overflow-x-auto">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Slide ${idx + 1}: ${slide.kicker[lang]}`}
                    className={`group text-left py-1 whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-white' : 'text-white/55 hover:text-white/85'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <span className={`font-mono tabular-nums ${active ? 'text-[#FA7C19]' : ''}`}>0{idx + 1}</span>
                      <span className="hidden sm:inline">
                        {slide.id === 'unified'
                          ? lang === 'en' ? 'Unified' : '統合基盤'
                          : slide.id === 'pvone-ai'
                          ? 'PVOne.AI'
                          : slide.id === 'modules'
                          ? lang === 'en' ? 'Modules' : '14製品'
                          : lang === 'en' ? 'Velocity' : '導入成果'}
                      </span>
                    </div>
                    <div className="mt-1.5 h-[2px] w-14 sm:w-20 bg-white/15 overflow-hidden">
                      {active && (
                        <div
                          key={`${activeIndex}-${isPaused}`}
                          className="h-full bg-[#FA7C19] animate-progress-fill"
                          style={{
                            animationDuration: `${SLIDE_DURATION_MS}ms`,
                            animationPlayState: isPaused ? 'paused' : 'running',
                          }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback + Quick Utilities (Search & Japanese Toggle) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="flex items-center gap-1 pr-2 sm:pr-3 border-r border-white/15">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={UI_COPY.utility.prevSlide[lang]}
                  className="w-8 h-8 rounded flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={
                    isPaused
                      ? UI_COPY.utility.playSlide[lang]
                      : UI_COPY.utility.pauseSlide[lang]
                  }
                  className="w-8 h-8 rounded flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={UI_COPY.utility.nextSlide[lang]}
                  className="w-8 h-8 rounded flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium text-white/85 hover:text-white hover:bg-white/10 border border-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{UI_COPY.utility.searchShort[lang]}</span>
                <span className="hidden md:inline font-mono text-[10px] text-white/55">
                  ⌘K
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeLang(lang === 'en' ? 'ja' : 'en')}
                aria-label="Toggle language between English and Japanese"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-white/90 hover:text-white hover:bg-white/10 border border-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? '日本語' : 'EN'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip */}
      <div className="bg-white text-[#002250] border-b border-[#D8E1EC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
          {PROOF_METRICS.map((item, idx) => (
            <div
              key={item.value + idx}
              className="py-7 lg:py-8 px-2 sm:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between"
            >
              <div className="font-mono tabular-nums text-3xl lg:text-4xl font-semibold text-[#002250] tracking-tight">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-[#002250]">
                {item.label[lang]}
              </div>
              <div className="mt-0.5 text-xs text-[#5B6E87]">
                {item.detail[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
