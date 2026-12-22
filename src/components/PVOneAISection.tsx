import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { IMAGES, PVONE_COMPARISON, UI_COPY, Language } from '../data/rxlogixData';

interface PVOneAISectionProps {
  lang: Language;
  onPlayRecording: (recordingId: string) => void;
  onRequestDemo: (context: string) => void;
}

export default function PVOneAISection({
  lang,
  onPlayRecording,
  onRequestDemo,
}: PVOneAISectionProps) {
  const [mode, setMode] = useState<'ai' | 'manual'>('ai');
  const [imgErr, setImgErr] = useState(false);

  const totalManual = PVONE_COMPARISON.reduce((sum, s) => sum + s.manualMin, 0);
  const totalAi = PVONE_COMPARISON.reduce((sum, s) => sum + s.aiMin, 0);
  const pctSaved = Math.round(((totalManual - totalAi) / totalManual) * 100);

  return (
    <section
      id="pvone-ai"
      className="relative bg-[#001533] text-white py-20 lg:py-28 overflow-hidden rx-grid-dark"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Narrative + Visual */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-semibold text-[#FA7C19] mb-2.5">
                {UI_COPY.sections.aiKicker[lang]}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-white tracking-[-0.02em] leading-[1.15]">
                {UI_COPY.sections.aiTitle[lang]}
              </h2>
              <p className="mt-4 text-base text-white/75 leading-relaxed">
                {UI_COPY.sections.aiSub[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onPlayRecording('pvone-ai')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{lang === 'en' ? 'Watch AI walkthrough' : 'AI動画を再生'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDemo('PVOne.AI')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/85 hover:text-[#FA7C19] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'en' ? 'Schedule AI briefing' : 'AI紹介を予約'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-white/12 aspect-[16/9] bg-[#0B1528]">
              {!imgErr ? (
                <img
                  src={IMAGES.heroAi}
                  alt={
                    lang === 'en'
                      ? 'Optical glass prism representing governed PVOne.AI safety intelligence'
                      : '統制されたPVOne.AI安全性インテリジェンスを象徴する光学プリズム'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0B1528] to-[#11315A]" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001533]/92 via-[#001533]/40 to-transparent px-5 py-4 flex items-center justify-between text-xs text-white/80">
                <span>
                  {lang === 'en'
                    ? 'Human-in-the-loop · Zero black-box outputs'
                    : '人間確認必須 · ブラックボックス排除'}
                </span>
                <span className="font-mono tabular-nums text-[#FA7C19]">Part 11</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Before/After Timing Comparison */}
          <div className="lg:col-span-7 bg-[#002250] border border-white/12 rounded-lg p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {lang === 'en'
                      ? 'Per-case workflow duration'
                      : '1症例あたりの処理時間比較'}
                  </h3>
                  <p className="mt-1 text-xs text-white/65">
                    {lang === 'en'
                      ? 'Illustrative benchmark across intake, narrative, signal & QC steps'
                      : '受付・ナラティブ・シグナル・QC工程における参考ベンチマーク'}
                  </p>
                </div>

                {/* Segmented Interactive Comparison Toggle */}
                <div className="flex items-center gap-1 p-1 bg-[#001533] border border-white/12 rounded-lg w-fit shrink-0">
                  <button
                    type="button"
                    onClick={() => setMode('manual')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      mode === 'manual'
                        ? 'bg-white/15 text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {lang === 'en' ? 'Manual Legacy' : '従来手作業'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('ai')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      mode === 'ai'
                        ? 'bg-[#FA7C19] text-[#00183B]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {lang === 'en' ? 'With PVOne.AI' : 'PVOne.AI活用'}
                  </button>
                </div>
              </div>

              {/* Step Bars */}
              <div className="mt-6 space-y-6">
                {PVONE_COMPARISON.map((row) => {
                  const activeMin = mode === 'ai' ? row.aiMin : row.manualMin;
                  const maxScale = 40;
                  const activeWidthPct = Math.min(100, (activeMin / maxScale) * 100);
                  const manualWidthPct = Math.min(100, (row.manualMin / maxScale) * 100);
                  return (
                    <div key={row.step.en}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-medium text-white">
                          {row.step[lang]}
                        </span>
                        <span className="font-mono tabular-nums text-sm font-semibold text-white">
                          {activeMin} {lang === 'en' ? 'min' : '分'}
                          {mode === 'ai' && (
                            <span className="ml-2 text-xs text-[#FA7C19] font-normal">
                              ({lang === 'en' ? `was ${row.manualMin} min` : `従来 ${row.manualMin}分`})
                            </span>
                          )}
                        </span>
                      </div>

                      <div className="mt-2.5 h-2.5 bg-white/10 rounded-sm overflow-hidden relative">
                        {/* Subtle ghost reference when AI mode is active */}
                        {mode === 'ai' && (
                          <div
                            className="absolute inset-y-0 left-0 bg-white/15 rounded-sm"
                            style={{ width: `${manualWidthPct}%` }}
                          />
                        )}
                        <div
                          className={`absolute inset-y-0 left-0 rounded-sm transition-all duration-500 ease-out ${
                            mode === 'ai' ? 'bg-[#FA7C19]' : 'bg-white/45'
                          }`}
                          style={{ width: `${activeWidthPct}%` }}
                        />
                      </div>

                      <p className="mt-1.5 text-xs text-white/60">{row.note[lang]}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Summary Readout */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="text-xs text-white/65">
                  {mode === 'ai'
                    ? lang === 'en'
                      ? 'Total workflow time with PVOne.AI'
                      : 'PVOne.AI活用時の合計所要時間'
                    : lang === 'en'
                    ? 'Total manual legacy workflow time'
                    : '従来手作業の合計所要時間'}
                </div>
                <div className="mt-1 font-mono tabular-nums text-3xl lg:text-4xl font-semibold text-white">
                  {mode === 'ai' ? totalAi : totalManual}{' '}
                  <span className="text-base font-normal text-white/65">
                    {lang === 'en' ? 'minutes' : '分'}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-white/65">
                  {lang === 'en' ? 'Time reduction vs. manual' : '従来比での短縮率'}
                </div>
                <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#FA7C19]">
                  {mode === 'ai' ? `-${pctSaved}%` : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
