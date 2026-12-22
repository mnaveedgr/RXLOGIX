import { Globe, Search } from 'lucide-react';
import { Language, UI_COPY } from '../data/rxlogixData';
import RxLogixLogo from './RxLogixLogo';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenSearch: () => void;
  onRequestDemo: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({
  lang,
  onChangeLang,
  onOpenSearch,
  onRequestDemo,
  onNavigate,
}: FooterProps) {
  return (
    <footer className="bg-[#002250] text-white/80 border-t border-[#FA7C19]/30">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-4">
            <RxLogixLogo variant="plate" heightClass="h-9" />
            <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-xs">
              {lang === 'en'
                ? 'Enterprise pharmacovigilance and unified drug safety software built for global compliance.'
                : 'グローバルな規制コンプライアンスのための統合医薬品安全性プラットフォーム。'}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-white/15 text-xs font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{UI_COPY.utility.searchShort[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'en' ? 'ja' : 'en')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/15 text-xs font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? '日本語' : 'English'}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs font-semibold text-white mb-3.5">
              {lang === 'en' ? 'Platform' : 'プラットフォーム'}
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'platform', label: lang === 'en' ? 'Architecture' : 'アーキテクチャ' },
                { id: 'modules', label: lang === 'en' ? 'All 14 Modules' : '全14モジュール' },
                { id: 'domains', label: lang === 'en' ? 'Safety Domains' : '8つの安全性ドメイン' },
                { id: 'pvone-ai', label: 'PVOne.AI' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-white/65 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-white mb-3.5">
              {lang === 'en' ? 'Explore' : 'リソース'}
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'interact', label: lang === 'en' ? 'Product Recordings' : '製品動画ツアー' },
                { id: 'value', label: lang === 'en' ? 'ROI Value Estimator' : '導入効果シミュレーター' },
                { id: 'company', label: lang === 'en' ? 'Compliance & Assurance' : '規制準拠・セキュリティ' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-white/65 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onRequestDemo}
                  className="text-white/90 hover:text-white font-medium transition-colors"
                >
                  {UI_COPY.nav.requestDemo[lang]}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-white mb-3.5">
              {lang === 'en' ? 'Global Offices' : 'グローバル拠点'}
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Princeton, NJ · London · Tokyo · Bengaluru
            </p>
            <p className="mt-2.5 text-xs text-white/50">
              ISO 27001 · SOC 2 Type II · 21 CFR Part 11 · GxP
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
          <span>© {new Date().getFullYear()} RxLogix Corporation. {lang === 'en' ? 'All rights reserved.' : '無断転載を禁じます。'}</span>
          <span>
            {lang === 'en'
              ? 'Unified Safety Platform · FDA · EMA · PMDA · MHRA'
              : '統合安全性プラットフォーム · FDA · EMA · PMDA · MHRA 対応'}
          </span>
        </div>
      </div>
    </footer>
  );
}
