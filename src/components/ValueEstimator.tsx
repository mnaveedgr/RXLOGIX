import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { UI_COPY, Language } from '../data/rxlogixData';

interface ValueEstimatorProps {
  lang: Language;
  onRequestDemoWithEstimate: (summary: string) => void;
}

export default function ValueEstimator({
  lang,
  onRequestDemoWithEstimate,
}: ValueEstimatorProps) {
  const [monthlyCases, setMonthlyCases] = useState(1200);
  const [manualMinutes, setManualMinutes] = useState(75);
  const [hourlyRate, setHourlyRate] = useState(65);
  const [regionsCount, setRegionsCount] = useState(3);

  const results = useMemo(() => {
    const annualCases = monthlyCases * 12;
    const currentHours = (annualCases * manualMinutes) / 60;
    // Efficiency factor bounded realistically based on workflow scale & region count
    const efficiencyPct = Math.min(48, 34 + regionsCount * 2.5);
    const savedHours = Math.round(currentHours * (efficiencyPct / 100));
    const unifiedHours = Math.round(currentHours - savedHours);
    const annualSavingsUsd = savedHours * hourlyRate;
    const currentCostUsd = Math.round(currentHours * hourlyRate);
    const recommended =
      monthlyCases >= 3000
        ? 'PV DataHub + PVOne.AI + PV Signal + PV Insights'
        : monthlyCases >= 800
        ? 'PV Intake + PV Reports + PV Signal + PV DataHub'
        : 'PV Intake + PV Reports + PV DataHub';

    return {
      annualCases,
      currentHours: Math.round(currentHours),
      unifiedHours,
      savedHours,
      efficiencyPct: Math.round(efficiencyPct),
      annualSavingsUsd,
      currentCostUsd,
      recommended,
    };
  }, [monthlyCases, manualMinutes, hourlyRate, regionsCount]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ja-JP', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const formatNum = (val: number) =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ja-JP').format(val);

  const barScale = Math.max(results.currentHours, 1);
  const currentBarWidth = 100;
  const unifiedBarWidth = Math.max(12, Math.round((results.unifiedHours / barScale) * 100));

  return (
    <section id="value" className="bg-[#F4F7FB] py-20 lg:py-28 border-b border-[#DCE4EE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C45100] mb-2.5">
            {UI_COPY.sections.valueKicker[lang]}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
            {UI_COPY.sections.valueTitle[lang]}
          </h2>
          <p className="mt-4 text-base text-[#3C506B] leading-relaxed">
            {UI_COPY.sections.valueSub[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Input Controls */}
          <div className="lg:col-span-6 bg-white border border-[#DCE4EE] rounded-lg p-7 lg:p-9 space-y-7">
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor="slider-cases"
                  className="text-sm font-semibold text-[#002250]"
                >
                  {lang === 'en' ? 'Monthly ICSR case volume' : '月間ICSR症例件数'}
                </label>
                <span className="font-mono tabular-nums text-base font-semibold text-[#C45100]">
                  {formatNum(monthlyCases)}
                </span>
              </div>
              <input
                id="slider-cases"
                type="range"
                min={200}
                max={6000}
                step={100}
                value={monthlyCases}
                onChange={(e) => setMonthlyCases(Number(e.target.value))}
                className="rx-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono tabular-nums text-[#5B6E87]">
                <span>200</span>
                <span>6,000 / {lang === 'en' ? 'mo' : '月'}</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor="slider-minutes"
                  className="text-sm font-semibold text-[#002250]"
                >
                  {lang === 'en' ? 'Average manual minutes per case' : '1症例あたりの平均手動時間'}
                </label>
                <span className="font-mono tabular-nums text-base font-semibold text-[#C45100]">
                  {manualMinutes} {lang === 'en' ? 'min' : '分'}
                </span>
              </div>
              <input
                id="slider-minutes"
                type="range"
                min={30}
                max={140}
                step={5}
                value={manualMinutes}
                onChange={(e) => setManualMinutes(Number(e.target.value))}
                className="rx-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono tabular-nums text-[#5B6E87]">
                <span>30 {lang === 'en' ? 'min' : '分'}</span>
                <span>140 {lang === 'en' ? 'min' : '分'}</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor="slider-rate"
                  className="text-sm font-semibold text-[#002250]"
                >
                  {lang === 'en' ? 'Blended hourly operations cost (USD)' : '運用単価（USD/時間）'}
                </label>
                <span className="font-mono tabular-nums text-base font-semibold text-[#C45100]">
                  ${hourlyRate}
                </span>
              </div>
              <input
                id="slider-rate"
                type="range"
                min={35}
                max={130}
                step={5}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="rx-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono tabular-nums text-[#5B6E87]">
                <span>$35</span>
                <span>$130</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-sm font-semibold text-[#002250]">
                  {lang === 'en' ? 'Regulatory regions covered' : '対象規制地域数'}
                </span>
                <span className="font-mono tabular-nums text-base font-semibold text-[#C45100]">
                  {regionsCount} {lang === 'en' ? 'regions' : '地域'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setRegionsCount(count)}
                    className={`py-2 text-xs font-semibold rounded-md border transition-colors ${
                      regionsCount === count
                        ? 'bg-[#002250] text-white border-[#002250]'
                        : 'bg-[#F4F7FB] text-[#3C506B] border-[#D8E1EC] hover:text-[#002250]'
                    }`}
                  >
                    {count === 1
                      ? lang === 'en' ? '1 Region' : '1地域'
                      : count === 4
                      ? lang === 'en' ? '4+ Global' : '4+ 地域'
                      : lang === 'en' ? `${count} Regions` : `${count}地域`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculated Value Panel */}
          <div className="lg:col-span-6 bg-[#002250] text-white rounded-lg p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-[#FA7C19]">
                {lang === 'en'
                  ? 'Projected annual operational savings'
                  : '年間見込み運用コスト削減額'}
              </div>
              <div className="mt-2 font-mono tabular-nums text-4xl lg:text-5xl font-semibold text-white tracking-tight">
                {formatCurrency(results.annualSavingsUsd)}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-6 py-5 border-y border-white/12">
                <div>
                  <div className="text-xs text-white/65">
                    {lang === 'en' ? 'Hours saved / year' : '年間削減時間'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
                    {formatNum(results.savedHours)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-white/65">
                    {lang === 'en' ? 'Cycle time reduction' : '処理時間短縮率'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#FA7C19]">
                    -{results.efficiencyPct}%
                  </div>
                </div>
              </div>

              {/* Crisp Inline Comparison Bars */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-white/75 mb-1.5">
                    <span>{lang === 'en' ? 'Current annual effort' : '現行の年間工数'}</span>
                    <span className="font-mono tabular-nums">
                      {formatNum(results.currentHours)} {lang === 'en' ? 'hrs' : '時間'}
                    </span>
                  </div>
                  <div className="h-3 bg-white/12 rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-white/35 rounded-sm transition-all duration-300"
                      style={{ width: `${currentBarWidth}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-white mb-1.5">
                    <span>{lang === 'en' ? 'With RxLogix Unified' : 'RxLogix 統合後'}</span>
                    <span className="font-mono tabular-nums text-[#FA7C19]">
                      {formatNum(results.unifiedHours)} {lang === 'en' ? 'hrs' : '時間'}
                    </span>
                  </div>
                  <div className="h-3 bg-white/12 rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-[#FA7C19] rounded-sm transition-all duration-300"
                      style={{ width: `${unifiedBarWidth}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/12">
                <div className="text-xs text-white/65">
                  {lang === 'en' ? 'Recommended starting stack' : '推奨スタート構成'}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {results.recommended}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  onRequestDemoWithEstimate(
                    `ROI Estimate: ${formatNum(monthlyCases)} cases/mo, ~${formatCurrency(
                      results.annualSavingsUsd
                    )}/yr projected savings (${results.recommended})`
                  )
                }
                className="w-full py-3.5 px-6 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>{UI_COPY.cta.sendEstimate[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-2.5 text-[11px] text-white/50 text-center">
                {lang === 'en'
                  ? 'Illustrative planning estimate based on your entered inputs.'
                  : '入力値に基づく概算シミュレーション結果です。'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
