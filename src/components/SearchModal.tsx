import { useState, useEffect, useMemo, useRef } from 'react';
import { ArrowRight, Play, Search, X } from 'lucide-react';
import {
  SAFETY_MODULES,
  SAFETY_DOMAINS,
  RECORDINGS,
  Language,
} from '../data/rxlogixData';

interface SearchResult {
  id: string;
  kind: 'module' | 'domain' | 'recording' | 'section';
  kindLabel: string;
  title: string;
  subtitle: string;
  action: () => void;
}

interface SearchModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onOpenModule: (moduleId: string) => void;
  onSelectDomain: (domainId: string) => void;
  onPlayRecording: (recordingId: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function SearchModal({
  isOpen,
  lang,
  onClose,
  onOpenModule,
  onSelectDomain,
  onPlayRecording,
  onNavigate,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const allItems = useMemo<SearchResult[]>(() => {
    const moduleItems: SearchResult[] = SAFETY_MODULES.map((m) => ({
      id: `mod-${m.id}`,
      kind: 'module',
      kindLabel: lang === 'en' ? 'Module' : '製品',
      title: m.name,
      subtitle: `${m.tagline[lang]} · ${m.regions}`,
      action: () => {
        onClose();
        onNavigate('modules');
        onOpenModule(m.id);
      },
    }));

    const domainItems: SearchResult[] = SAFETY_DOMAINS.map((d) => ({
      id: `dom-${d.id}`,
      kind: 'domain',
      kindLabel: lang === 'en' ? 'Domain' : 'ドメイン',
      title: d.name[lang],
      subtitle: d.shortDesc[lang],
      action: () => {
        onClose();
        onSelectDomain(d.id);
        onNavigate('domains');
      },
    }));

    const recordingItems: SearchResult[] = RECORDINGS.map((r) => ({
      id: `rec-${r.id}`,
      kind: 'recording',
      kindLabel: lang === 'en' ? 'Recording' : '動画',
      title: r.title[lang],
      subtitle: `${r.moduleLabel} · ${r.durationText}`,
      action: () => {
        onClose();
        onPlayRecording(r.id);
      },
    }));

    const sectionItems: SearchResult[] = [
      {
        id: 'sec-pvone',
        kind: 'section',
        kindLabel: lang === 'en' ? 'Page' : 'セクション',
        title: 'PVOne.AI',
        subtitle:
          lang === 'en'
            ? 'Agentic AI workflow comparison and guardrails'
            : 'AIワークフロー比較と監査対応ガードレール',
        action: () => {
          onClose();
          onNavigate('pvone-ai');
        },
      },
      {
        id: 'sec-value',
        kind: 'section',
        kindLabel: lang === 'en' ? 'Tool' : 'ツール',
        title: lang === 'en' ? 'ROI Value Estimator' : '導入効果シミュレーター',
        subtitle:
          lang === 'en'
            ? 'Calculate projected annual hours and cost savings'
            : '年間削減時間とコスト効果を試算',
        action: () => {
          onClose();
          onNavigate('value');
        },
      },
    ];

    return [...sectionItems, ...moduleItems, ...recordingItems, ...domainItems];
  }, [lang, onClose, onNavigate, onOpenModule, onPlayRecording, onSelectDomain]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.kindLabel.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      }
      if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, filtered, activeIdx, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global site search"
    >
      <div
        className="absolute inset-0 bg-[#002250]/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-lg shadow-2xl border border-[#D8E1EC] overflow-hidden animate-modal-in">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#D8E1EC]">
          <Search className="w-5 h-5 text-[#5B6E87] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search 14 modules, 8 domains, recordings, PVOne.AI...'
                : '14製品・8ドメイン・動画・PVOne.AIを検索...'
            }
            className="flex-1 text-base text-[#002250] placeholder:text-[#94A3B8] outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded flex items-center justify-center text-[#5B6E87] hover:text-[#002250] hover:bg-[#F4F7FB] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#EDF2F8]">
          {filtered.length === 0 ? (
            <div className="py-12 px-6 text-center text-sm text-[#5B6E87]">
              {lang === 'en'
                ? `No results found for “${query}”.`
                : `「${query}」に一致する結果はありません。`}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.action}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors ${
                    selected ? 'bg-[#FFF6EE]' : 'bg-white hover:bg-[#F7F9FC]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-sm font-semibold text-[#002250] truncate">
                        {item.title}
                      </span>
                      <span className="text-[11px] font-medium text-[#C45100] shrink-0">
                        {item.kindLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6E87] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.kind === 'recording' ? (
                    <Play className="w-4 h-4 text-[#FA7C19] shrink-0 fill-current" />
                  ) : (
                    <ArrowRight className={`w-4 h-4 shrink-0 ${selected ? 'text-[#FA7C19]' : 'text-[#94A3B8]'}`} />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#F4F7FB] border-t border-[#DCE4EE] flex items-center justify-between text-[11px] text-[#64748B]">
          <span>
            {lang === 'en'
              ? 'Use ↑ ↓ to navigate · Enter to open · Esc to close'
              : '↑ ↓ 選択 · Enter 開く · Esc 閉じる'}
          </span>
          <span className="font-mono tabular-nums">
            {filtered.length} {lang === 'en' ? 'results' : '件'}
          </span>
        </div>
      </div>
    </div>
  );
}
