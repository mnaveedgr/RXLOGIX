import { useState, useMemo, useEffect } from 'react';
import { ArrowRight, Play, Search, X, Check } from 'lucide-react';
import {
  SAFETY_MODULES,
  SAFETY_DOMAINS,
  UI_COPY,
  Language,
  ModuleCategory,
  SafetyModule,
} from '../data/rxlogixData';

interface ModulesSectionProps {
  lang: Language;
  selectedModuleId: string | null;
  onSelectModule: (id: string | null) => void;
  onPlayRecording: (recordingId: string) => void;
  onRequestDemoWithModule: (moduleName: string) => void;
}

const FILTER_TABS: { id: ModuleCategory; label: { en: string; ja: string } }[] = [
  { id: 'all', label: { en: 'All 14', ja: '全14製品' } },
  { id: 'core', label: { en: 'Core Products', ja: '主要3製品' } },
  { id: 'data', label: { en: 'Data & AI', ja: 'データ・AI' } },
  { id: 'operations', label: { en: 'Operations', ja: '運用業務' } },
  { id: 'regulatory', label: { en: 'Regulatory', ja: '規制対応' } },
];

export default function ModulesSection({
  lang,
  selectedModuleId,
  onSelectModule,
  onPlayRecording,
  onRequestDemoWithModule,
}: ModulesSectionProps) {
  const [category, setCategory] = useState<ModuleCategory>('all');
  const [query, setQuery] = useState('');

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAFETY_MODULES.filter((mod) => {
      const catMatch = category === 'all' || mod.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.tagline[lang].toLowerCase().includes(q) ||
        mod.summary[lang].toLowerCase().includes(q) ||
        mod.regions.toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  const activeModule: SafetyModule | null = useMemo(
    () => SAFETY_MODULES.find((m) => m.id === selectedModuleId) || null,
    [selectedModuleId]
  );

  useEffect(() => {
    if (!activeModule) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectModule(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModule, onSelectModule]);

  return (
    <section id="modules" className="bg-white py-20 lg:py-28 border-b border-[#DCE4EE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#C45100] mb-2.5">
              {UI_COPY.sections.modulesKicker[lang]}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
              {UI_COPY.sections.modulesTitle[lang]}
            </h2>
            <p className="mt-4 text-base text-[#3C506B] leading-relaxed">
              {UI_COPY.sections.modulesSub[lang]}
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'en' ? 'Filter modules by name...' : 'モジュール名で絞り込み...'
              }
              aria-label="Filter modules"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F4F7FB] border border-[#DCE4EE] rounded-md text-[#0D1B2E] placeholder:text-[#64748B] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Interactive Segmented Filter Tabs */}
        <div className="mt-9 flex items-center gap-1 p-1 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg w-fit max-w-full overflow-x-auto">
          {FILTER_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-all duration-150 ${
                  active
                    ? 'bg-[#002250] text-white shadow-sm'
                    : 'text-[#3C506B] hover:text-[#002250]'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Modules Grid — Clean editorial cards, zero pills */}
        {filteredModules.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-[#DCE4EE] rounded-lg bg-[#F4F7FB]">
            <p className="text-sm text-[#44566C]">
              {lang === 'en'
                ? 'No modules matched your filter.'
                : '該当するモジュールが見つかりません。'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-3 text-sm font-semibold text-[#C45100] hover:underline"
            >
              {lang === 'en' ? 'Reset filters' : '絞り込みをリセット'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DCE4EE] border border-[#DCE4EE] rounded-lg overflow-hidden">
            {filteredModules.map((mod) => {
              const isCore = mod.category === 'core' || mod.id === 'pv-datahub';
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`group text-left p-6 lg:p-7 flex flex-col justify-between transition-colors duration-150 ${
                    isCore ? 'bg-[#F8FAFD] hover:bg-[#FFF6EE]' : 'bg-white hover:bg-[#F8FAFD]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5B6E87]">
                      <span>
                        <span className="font-mono tabular-nums text-[#C45100] font-semibold">
                          {mod.code}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{mod.categoryLabel[lang]}</span>
                      </span>
                      <span className="text-[11px] text-[#5B6E87] truncate">
                        {mod.regions}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#002250] group-hover:text-[#C45100] transition-colors">
                      {mod.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#3C506B] leading-relaxed">
                      {mod.tagline[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDF2F8] flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#002250] truncate">
                      {mod.outcome[lang]}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#FA7C19] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Module Detail Slide-Over Drawer */}
      {activeModule && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-drawer-title"
        >
          <div
            className="absolute inset-0 bg-[#002250]/55 backdrop-blur-[2px]"
            onClick={() => onSelectModule(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl border-l border-[#DCE4EE] flex flex-col justify-between animate-drawer-in">
            <div className="p-7 lg:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="text-xs text-[#5B6E87]">
                  <span className="font-mono tabular-nums text-[#C45100] font-semibold">
                    {activeModule.code}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeModule.categoryLabel[lang]}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeModule.regions}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectModule(null)}
                  aria-label="Close module details"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-[#3C506B] hover:text-[#002250] hover:bg-[#F4F7FB] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3
                id="module-drawer-title"
                className="mt-4 font-display text-3xl font-bold text-[#002250] tracking-tight"
              >
                {activeModule.name}
              </h3>
              <p className="mt-2 text-base font-medium text-[#C45100]">
                {activeModule.tagline[lang]}
              </p>
              <p className="mt-4 text-sm text-[#3C506B] leading-relaxed">
                {activeModule.summary[lang]}
              </p>

              <div className="mt-6 py-4 px-5 bg-[#F4F7FB] border border-[#D8E1EC] rounded-md">
                <div className="text-xs text-[#5B6E87]">
                  {lang === 'en' ? 'Primary business outcome' : '主な導入効果'}
                </div>
                <div className="mt-1 text-base font-semibold text-[#002250]">
                  {activeModule.outcome[lang]}
                </div>
              </div>

              <div className="mt-7">
                <h4 className="text-xs font-semibold text-[#002250] mb-3.5">
                  {lang === 'en' ? 'Key capabilities' : '主な機能'}
                </h4>
                <ul className="space-y-3">
                  {activeModule.capabilities[lang].map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#002250]">
                      <Check className="w-4 h-4 text-[#FA7C19] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-6 border-t border-[#E2E8F0]">
                <div className="text-xs font-semibold text-[#002250] mb-2">
                  {lang === 'en' ? 'Connected safety domains' : '連携する安全性ドメイン'}
                </div>
                <p className="text-sm text-[#3C506B]">
                  {activeModule.domainIds
                    .map((dId) => SAFETY_DOMAINS.find((d) => d.id === dId)?.name[lang])
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 p-6 bg-white border-t border-[#D8E1EC] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  const modName = activeModule.name;
                  onSelectModule(null);
                  onRequestDemoWithModule(modName);
                }}
                className="flex-1 py-3 px-5 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                {UI_COPY.cta.requestDemoModule[lang]}
              </button>
              <button
                type="button"
                onClick={() => {
                  const recId = activeModule.recordingId;
                  onSelectModule(null);
                  onPlayRecording(recId);
                }}
                className="inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#002250] hover:bg-[#001533] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#FA7C19]" />
                <span>{UI_COPY.cta.watchRecording[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
