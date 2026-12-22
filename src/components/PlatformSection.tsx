import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGES, PLATFORM_LAYERS, UI_COPY, Language } from '../data/rxlogixData';

interface PlatformSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export default function PlatformSection({ lang, onNavigate }: PlatformSectionProps) {
  const [activeLayerId, setActiveLayerId] = useState(PLATFORM_LAYERS[1].id);
  const [imgErr, setImgErr] = useState(false);

  const activeLayer =
    PLATFORM_LAYERS.find((l) => l.id === activeLayerId) || PLATFORM_LAYERS[0];

  return (
    <section id="platform" className="bg-[#F4F7FB] border-b border-[#DCE4EE] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C45100] mb-2.5">
            {UI_COPY.sections.platformKicker[lang]}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
            {UI_COPY.sections.platformTitle[lang]}
          </h2>
          <p className="mt-4 text-base text-[#3C506B] leading-relaxed">
            {UI_COPY.sections.platformSub[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive 3-Layer Stack Selector */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
            {PLATFORM_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`text-left py-6 px-5 transition-colors duration-200 ${
                    isSelected ? 'bg-white' : 'bg-transparent hover:bg-white/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono tabular-nums text-xs font-semibold ${
                            isSelected ? 'text-[#C45100]' : 'text-[#5B6E87]'
                          }`}
                        >
                          {layer.number}.
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#002250]">
                          {layer.title[lang]}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm text-[#3C506B] pl-7">
                        {layer.subtitle[lang]}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#FA7C19] translate-x-0.5'
                          : 'text-[#94A3B8]'
                      }`}
                    />
                  </div>

                  {isSelected && (
                    <div className="mt-5 pl-7 animate-fade-slide-up">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#002250]">
                        {layer.items[lang].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#FA7C19] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 pt-3 border-t border-[#E8EEF5] text-xs font-medium text-[#3C506B]">
                        {layer.outcome[lang]}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Architectural Frosted Stack Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] rounded-lg overflow-hidden border border-[#DCE4EE] bg-[#E8EEF5]">
              {!imgErr ? (
                <img
                  src={IMAGES.platformDatahub}
                  alt={
                    lang === 'en'
                      ? 'Layered frosted glass architecture representing the unified safety data hub'
                      : '統合安全性データハブを表現した多層フロストガラス構造'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out"
                  style={{
                    transform:
                      activeLayer.id === 'sources'
                        ? 'scale(1.03) translateY(8px)'
                        : activeLayer.id === 'core'
                        ? 'scale(1.0)'
                        : 'scale(1.03) translateY(-8px)',
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#E2E8F0] to-[#CBD5E1]" />
              )}

              {/* Bottom caption scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#002250]/92 via-[#002250]/50 to-transparent p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-[#FA7C19]">
                      {activeLayer.number} · {lang === 'en' ? 'Active layer' : '選択中レイヤー'}
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-white">
                      {activeLayer.title[lang]}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('modules')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FA7C19] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'en' ? 'See 14 modules' : '14製品を見る'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>
                {lang === 'en'
                  ? 'Regulatory alignment: FDA · EMA · PMDA · MHRA · Health Canada'
                  : '対応規制当局: FDA · EMA · PMDA · MHRA · Health Canada'}
              </span>
              <span className="font-mono tabular-nums">E2B R2 / R3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
