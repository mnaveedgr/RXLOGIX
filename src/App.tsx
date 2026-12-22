import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import PlatformSection from './components/PlatformSection';
import ModulesSection from './components/ModulesSection';
import DomainsSolutionsSection from './components/DomainsSolutionsSection';
import PVOneAISection from './components/PVOneAISection';
import RecordingsTheater from './components/RecordingsTheater';
import ValueEstimator from './components/ValueEstimator';
import CompanySection from './components/CompanySection';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import DemoModal from './components/DemoModal';
import { Language } from './data/rxlogixData';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rxlogix_lang');
      return saved === 'ja' ? 'ja' : 'en';
    } catch {
      return 'en';
    }
  });

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [selectedDomainId, setSelectedDomainId] = useState<string>('case-intake');
  const [activeRecordingId, setActiveRecordingId] = useState<string>('overview');
  const [autoPlaySignal, setAutoPlaySignal] = useState<number>(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoContext, setDemoContext] = useState('');

  // Persist language choice and update html lang attribute
  const handleChangeLang = useCallback((next: Language) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('rxlogix_lang', next);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Global Cmd+K / Ctrl+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePlayRecording = useCallback(
    (recordingId: string) => {
      setActiveRecordingId(recordingId);
      setAutoPlaySignal((n) => n + 1);
      scrollToSection('interact');
    },
    [scrollToSection]
  );

  const handleRequestDemo = useCallback((context = '') => {
    setDemoContext(context);
    setDemoOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#002250]">
      <Header
        lang={lang}
        onRequestDemo={() => handleRequestDemo('Unified Safety Platform')}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSlider
          lang={lang}
          onChangeLang={handleChangeLang}
          onOpenSearch={() => setSearchOpen(true)}
          onRequestDemo={() => handleRequestDemo('Unified Safety Platform')}
          onNavigate={scrollToSection}
          onPlayRecording={handlePlayRecording}
        />

        <PlatformSection lang={lang} onNavigate={scrollToSection} />

        <ModulesSection
          lang={lang}
          selectedModuleId={selectedModuleId}
          onSelectModule={setSelectedModuleId}
          onPlayRecording={handlePlayRecording}
          onRequestDemoWithModule={(modName) => handleRequestDemo(modName)}
        />

        <DomainsSolutionsSection
          lang={lang}
          selectedDomainId={selectedDomainId}
          onSelectDomain={setSelectedDomainId}
          onOpenModule={(modId) => {
            setSelectedModuleId(modId);
            scrollToSection('modules');
          }}
          onRequestDemo={(ctx) => handleRequestDemo(ctx)}
        />

        <PVOneAISection
          lang={lang}
          onPlayRecording={handlePlayRecording}
          onRequestDemo={(ctx) => handleRequestDemo(ctx)}
        />

        <RecordingsTheater
          lang={lang}
          activeRecordingId={activeRecordingId}
          autoPlaySignal={autoPlaySignal}
          onSelectRecording={setActiveRecordingId}
          onRequestDemo={(ctx) => handleRequestDemo(ctx)}
        />

        <ValueEstimator
          lang={lang}
          onRequestDemoWithEstimate={(summary) => handleRequestDemo(summary)}
        />

        <CompanySection
          lang={lang}
          onRequestDemo={() => handleRequestDemo('Unified Safety Platform')}
          onPlayRecording={handlePlayRecording}
        />
      </main>

      <Footer
        lang={lang}
        onChangeLang={handleChangeLang}
        onOpenSearch={() => setSearchOpen(true)}
        onRequestDemo={() => handleRequestDemo('Unified Safety Platform')}
        onNavigate={scrollToSection}
      />

      <SearchModal
        isOpen={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onOpenModule={(modId) => setSelectedModuleId(modId)}
        onSelectDomain={(domId) => setSelectedDomainId(domId)}
        onPlayRecording={handlePlayRecording}
        onNavigate={scrollToSection}
      />

      <DemoModal
        isOpen={demoOpen}
        lang={lang}
        initialContext={demoContext}
        onClose={() => setDemoOpen(false)}
      />
    </div>
  );
}
