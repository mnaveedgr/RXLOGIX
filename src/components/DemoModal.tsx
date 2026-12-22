import { useState, useEffect, FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SAFETY_MODULES, Language } from '../data/rxlogixData';

interface DemoSubmission {
  refId: string;
  name: string;
  email: string;
  company: string;
  region: string;
  focus: string;
  notes: string;
  submittedAt: string;
}

interface DemoModalProps {
  isOpen: boolean;
  lang: Language;
  initialContext: string;
  onClose: () => void;
}

const STORAGE_KEY = 'rxlogix_demo_requests';

export default function DemoModal({
  isOpen,
  lang,
  initialContext,
  onClose,
}: DemoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [region, setRegion] = useState('North America (FDA)');
  const [focus, setFocus] = useState('Unified Safety Platform');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<DemoSubmission | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubmitted(null);
      setCopied(false);
      if (initialContext) {
        if (initialContext.startsWith('ROI Estimate:')) {
          setFocus('Unified Safety Platform');
          setNotes(initialContext);
        } else if (initialContext.startsWith('Walkthrough:')) {
          setFocus('Unified Safety Platform');
          setNotes(initialContext);
        } else {
          setFocus(initialContext);
          setNotes('');
        }
      }
    }
  }, [isOpen, initialContext]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!name.trim() || !company.trim() || !emailValid) {
      setError(
        lang === 'en'
          ? 'Please enter your name, company, and a valid work email address.'
          : 'お名前、会社名、有効なメールアドレスを入力してください。'
      );
      return;
    }

    const refId = `RXL-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: DemoSubmission = {
      refId,
      name: name.trim(),
      email: trimmedEmail,
      company: company.trim(),
      region,
      focus,
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues safely
    }

    setError('');
    setSubmitted(record);
  };

  const handleCopyRef = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.refId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#002250]/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-lg shadow-2xl border border-[#D8E1EC] max-h-[92vh] overflow-y-auto animate-modal-in">
        <div className="px-7 py-6 border-b border-[#D8E1EC] flex items-start justify-between gap-4">
          <div>
            <h3
              id="demo-modal-title"
              className="font-display text-2xl font-bold text-[#002250] tracking-tight"
            >
              {lang === 'en' ? 'Request a tailored demo' : '個別デモを依頼する'}
            </h3>
            <p className="mt-1 text-sm text-[#3C506B]">
              {lang === 'en'
                ? 'A safety specialist will prepare a focused 30-minute walkthrough.'
                : '専任スペシャリストが30分の個別デモンストレーションをご案内します。'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo dialog"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#5B6E87] hover:text-[#002250] hover:bg-[#F4F7FB] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-7 lg:p-8">
            <div className="w-11 h-11 rounded-full bg-[#FA7C19]/15 text-[#C45100] flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="mt-4 font-display text-xl font-bold text-[#002250]">
              {lang === 'en'
                ? 'Demo request received'
                : 'デモ依頼を受け付けました'}
            </h4>
            <p className="mt-2 text-sm text-[#3C506B] leading-relaxed">
              {lang === 'en'
                ? `Thank you, ${submitted.name}. We saved your inquiry for ${submitted.focus} and prepared reference ID below.`
                : `${submitted.name} 様、ありがとうございます。${submitted.focus} に関するご依頼を記録いたしました。`}
            </p>

            <div className="mt-5 p-4 bg-[#F4F7FB] border border-[#D8E1EC] rounded-md flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#5B6E87]">
                  {lang === 'en' ? 'Reference ID' : '受付番号'}
                </div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#002250]">
                  {submitted.refId}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D8E1EC] rounded text-xs font-semibold text-[#002250] hover:bg-[#EAF0F7] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#C45100]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (lang === 'en' ? 'Copied' : 'コピー済') : (lang === 'en' ? 'Copy' : 'コピー')}</span>
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#002250] text-white text-sm font-semibold rounded-md hover:bg-[#001533] transition-colors"
              >
                {lang === 'en' ? 'Return to site' : 'サイトへ戻る'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 space-y-5" noValidate>
            {error && (
              <div className="p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#991B1B]">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-name"
                  className="block text-xs font-semibold text-[#002250] mb-1.5"
                >
                  {lang === 'en' ? 'Full name *' : 'お名前 *'}
                </label>
                <input
                  id="demo-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Jordan Patel' : '山田 太郎'}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250] placeholder:text-[#94A3B8]"
                />
              </div>
              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-xs font-semibold text-[#002250] mb-1.5"
                >
                  {lang === 'en' ? 'Work email *' : '勤務先メール *'}
                </label>
                <input
                  id="demo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250] placeholder:text-[#94A3B8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-company"
                  className="block text-xs font-semibold text-[#002250] mb-1.5"
                >
                  {lang === 'en' ? 'Organization *' : '企業・組織名 *'}
                </label>
                <input
                  id="demo-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={lang === 'en' ? 'Biopharma Corp' : '株式会社○○製薬'}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250] placeholder:text-[#94A3B8]"
                />
              </div>
              <div>
                <label
                  htmlFor="demo-region"
                  className="block text-xs font-semibold text-[#002250] mb-1.5"
                >
                  {lang === 'en' ? 'Primary region' : '主な対象地域'}
                </label>
                <select
                  id="demo-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250]"
                >
                  <option>North America (FDA)</option>
                  <option>Europe (EMA / MHRA)</option>
                  <option>Japan (PMDA)</option>
                  <option>Global Multi-Region</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-focus"
                className="block text-xs font-semibold text-[#002250] mb-1.5"
              >
                {lang === 'en' ? 'Primary interest' : '関心のある製品・領域'}
              </label>
              <select
                id="demo-focus"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250]"
              >
                <option value="Unified Safety Platform">
                  {lang === 'en' ? 'Full Unified Safety Platform' : '統合安全性プラットフォーム全体'}
                </option>
                <option value="PVOne.AI">PVOne.AI</option>
                {SAFETY_MODULES.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
                <option value="Emerging Biotech">Emerging Biotech</option>
                <option value="Mid-Size Pharma">Mid-Size Pharma</option>
                <option value="Global Enterprise">Global Enterprise</option>
                <option value="CRO Partners">CRO Partners</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="demo-notes"
                className="block text-xs font-semibold text-[#002250] mb-1.5"
              >
                {lang === 'en' ? 'Context or goals (optional)' : 'ご相談内容（任意）'}
              </label>
              <textarea
                id="demo-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Share monthly case volume, target timeline, or regulatory priorities...'
                    : '月間症例数や導入時期、規制要件などをお知らせください...'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#002250] placeholder:text-[#94A3B8] resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#64748B]">
                {lang === 'en'
                  ? 'Response within one business day.'
                  : '1営業日以内にご連絡いたします。'}
              </span>
              <button
                type="submit"
                className="px-6 py-3 bg-[#FA7C19] hover:bg-[#E06608] text-[#00183B] hover:text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                {lang === 'en' ? 'Submit demo request' : 'デモを申し込む'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
