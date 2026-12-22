import { ArrowRight, Play } from 'lucide-react';
import {
  TESTIMONIALS,
  TRUST_STANDARDS,
  GLOBAL_OFFICES,
  UI_COPY,
  Language,
} from '../data/rxlogixData';

interface CompanySectionProps {
  lang: Language;
  onRequestDemo: () => void;
  onPlayRecording: (recordingId: string) => void;
}

export default function CompanySection({
  lang,
  onRequestDemo,
  onPlayRecording,
}: CompanySectionProps) {
  return (
    <section id="company" className="bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C45100] mb-2.5">
            {UI_COPY.sections.companyKicker[lang]}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
            {UI_COPY.sections.companyTitle[lang]}
          </h2>
        </div>

        {/* Attributable Testimonials */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.author}
              className="p-8 bg-[#F4F7FB] border border-[#D8E1EC] rounded-lg flex flex-col justify-between"
            >
              <div>
                <div className="font-mono tabular-nums text-xs font-semibold text-[#C45100]">
                  {item.metric[lang]}
                </div>
                <blockquote className="mt-4 text-base lg:text-lg text-[#002250] leading-relaxed font-medium">
                  “{item.quote[lang]}”
                </blockquote>
              </div>
              <figcaption className="mt-6 pt-5 border-t border-[#D8E1EC]">
                <div className="text-sm font-semibold text-[#002250]">
                  {item.author}
                </div>
                <div className="text-xs text-[#5B6E87] mt-0.5">
                  {item.role[lang]} · {item.org}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Compliance & Security Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#D8E1EC] border border-[#D8E1EC] rounded-lg overflow-hidden">
          {TRUST_STANDARDS.map((std) => (
            <div key={std.title} className="bg-white p-6">
              <div className="font-display text-lg font-bold text-[#002250]">
                {std.title}
              </div>
              <div className="mt-1 text-xs text-[#5B6E87]">{std.note[lang]}</div>
            </div>
          ))}
        </div>

        {/* Global Presence */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#E2E8F0]">
          {GLOBAL_OFFICES.map((office) => (
            <div key={office.city}>
              <div className="text-sm font-semibold text-[#002250]">{office.city}</div>
              <div className="text-xs text-[#5B6E87] mt-0.5">{office.region[lang]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Focused Bottom Conversion Band */}
      <div className="bg-[#002250] text-white border-t-2 border-[#FA7C19]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-[-0.02em] leading-[1.15]">
              {UI_COPY.cta.bottomTitle[lang]}
            </h2>
            <p className="mt-3 text-base text-white/80 leading-relaxed">
              {UI_COPY.cta.bottomSub[lang]}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onRequestDemo}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FA7C19] text-[#00183B] hover:bg-[#E06608] hover:text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>{UI_COPY.nav.requestDemo[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onPlayRecording('overview')}
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/35 hover:border-[#FA7C19] hover:text-[#FA7C19] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{UI_COPY.cta.watchRecording[lang]}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
