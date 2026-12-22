import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SAFETY_DOMAINS,
  SAFETY_MODULES,
  SOLUTION_PROFILES,
  UI_COPY,
  Language,
} from '../data/rxlogixData';

interface DomainsSolutionsSectionProps {
  lang: Language;
  selectedDomainId: string;
  onSelectDomain: (id: string) => void;
  onOpenModule: (moduleId: string) => void;
  onRequestDemo: (context: string) => void;
}

export default function DomainsSolutionsSection({
  lang,
  selectedDomainId,
  onSelectDomain,
  onOpenModule,
  onRequestDemo,
}: DomainsSolutionsSectionProps) {
  const [activeSolutionId, setActiveSolutionId] = useState(SOLUTION_PROFILES[1].id);

  const activeDomain =
    SAFETY_DOMAINS.find((d) => d.id === selectedDomainId) || SAFETY_DOMAINS[0];
  const activeSolution =
    SOLUTION_PROFILES.find((s) => s.id === activeSolutionId) || SOLUTION_PROFILES[0];

  return (
    <section id="domains" className="bg-[#F4F7FB] py-20 lg:py-28 border-b border-[#DCE4EE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C45100] mb-2.5">
            {UI_COPY.sections.domainsKicker[lang]}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
            {UI_COPY.sections.domainsTitle[lang]}
          </h2>
        </div>

        {/* Interactive 8 Safety Domains Grid + Connected Modules Detail */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCE4EE] border border-[#DCE4EE] rounded-lg overflow-hidden">
            {SAFETY_DOMAINS.map((domain) => {
              const active = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => onSelectDomain(domain.id)}
                  className={`text-left p-5 transition-colors duration-150 ${
                    active
                      ? 'bg-[#002250] text-white'
                      : 'bg-white text-[#002250] hover:bg-[#FFF6EE]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={`font-mono tabular-nums text-xs font-semibold ${
                        active ? 'text-[#FA7C19]' : 'text-[#C45100]'
                      }`}
                    >
                      {domain.number}
                    </span>
                    <span
                      className={`font-mono tabular-nums text-sm font-semibold ${
                        active ? 'text-white' : 'text-[#002250]'
                      }`}
                    >
                      {domain.impactStat}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-base font-semibold leading-snug">
                    {domain.name[lang]}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            key={`${activeDomain.id}-${lang}`}
            className="lg:col-span-5 bg-white border border-[#DCE4EE] rounded-lg p-7 lg:p-8 animate-fade-slide-up"
          >
            <div className="flex items-baseline justify-between gap-3 text-xs text-[#5B6E87]">
              <span>
                {lang === 'en' ? 'Domain' : 'ドメイン'} {activeDomain.number} / 08
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#C45100]">
                {activeDomain.impactStat}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-[#002250] tracking-tight">
              {activeDomain.name[lang]}
            </h3>
            <p className="mt-3 text-sm text-[#3C506B] leading-relaxed">
              {activeDomain.shortDesc[lang]}
            </p>

            <div className="mt-5 pt-4 border-t border-[#EDF2F8]">
              <div className="text-xs text-[#5B6E87]">
                {lang === 'en' ? 'Operational shift' : '業務変革'}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#002250]">
                {activeDomain.beforeAfter[lang]}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EDF2F8]">
              <div className="text-xs font-semibold text-[#002250] mb-3">
                {lang === 'en' ? 'Connected modules' : '連携モジュール'}
              </div>
              <div className="divide-y divide-[#EDF2F8]">
                {activeDomain.moduleIds.map((mId) => {
                  const mod = SAFETY_MODULES.find((m) => m.id === mId);
                  if (!mod) return null;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onOpenModule(mod.id)}
                      className="w-full py-2.5 flex items-center justify-between gap-3 text-left group"
                    >
                      <div>
                        <span className="text-sm font-semibold text-[#002250] group-hover:text-[#C45100] transition-colors">
                          {mod.name}
                        </span>
                        <span className="ml-2 text-xs text-[#5B6E87] hidden sm:inline">
                          {mod.categoryLabel[lang]}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#FA7C19] transition-colors shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Solution Profiles Strip */}
        <div className="mt-16 pt-12 border-t border-[#DCE4EE]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-xl font-bold text-[#002250]">
              {lang === 'en' ? 'Solutions by organization stage' : '企業規模・フェーズ別ソリューション'}
            </h3>
            <div className="flex items-center gap-1 p-1 bg-white border border-[#D8E1EC] rounded-lg overflow-x-auto max-w-full">
              {SOLUTION_PROFILES.map((profile) => {
                const active = profile.id === activeSolution.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setActiveSolutionId(profile.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#002250] text-white'
                        : 'text-[#3C506B] hover:text-[#002250]'
                    }`}
                  >
                    {profile.name[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={`${activeSolution.id}-${lang}`}
            className="bg-white border border-[#D8E1EC] rounded-lg p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-fade-slide-up"
          >
            <div className="lg:col-span-6">
              <div className="text-xs font-semibold text-[#C45100]">
                {activeSolution.timeline[lang]}
              </div>
              <h4 className="mt-1 font-display text-2xl font-bold text-[#002250]">
                {activeSolution.name[lang]}
              </h4>
              <p className="mt-2 text-sm text-[#3C506B] leading-relaxed">
                {activeSolution.summary[lang]}
              </p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-[#EDF2F8] lg:pl-6">
              <div className="text-xs text-[#5B6E87]">
                {lang === 'en' ? 'Recommended starting stack' : '推奨スタート構成'}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#002250]">
                {activeSolution.recommendedModules.join(' · ')}
              </div>
              <div className="mt-3 text-xs text-[#3C506B]">
                {activeSolution.keyResult[lang]}
              </div>
            </div>
            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onRequestDemo(activeSolution.name[lang])}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Tailor demo' : '構成を相談'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
