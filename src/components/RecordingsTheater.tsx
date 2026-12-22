import { useState, useEffect, useMemo } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  ArrowRight,
  SkipForward,
} from 'lucide-react';
import { RECORDINGS, UI_COPY, Language } from '../data/rxlogixData';

interface RecordingsTheaterProps {
  lang: Language;
  activeRecordingId: string;
  autoPlaySignal: number;
  onSelectRecording: (id: string) => void;
  onRequestDemo: (context: string) => void;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export default function RecordingsTheater({
  lang,
  activeRecordingId,
  autoPlaySignal,
  onSelectRecording,
  onRequestDemo,
}: RecordingsTheaterProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [thumbErrors, setThumbErrors] = useState<Record<string, boolean>>({});

  const activeRec = useMemo(
    () => RECORDINGS.find((r) => r.id === activeRecordingId) || RECORDINGS[0],
    [activeRecordingId]
  );

  // Reset timeline whenever recording changes
  useEffect(() => {
    setElapsed(0);
  }, [activeRecordingId]);

  // Auto-start playback when jumped to from a CTA
  useEffect(() => {
    if (autoPlaySignal > 0) {
      setElapsed(0);
      setIsPlaying(true);
    }
  }, [autoPlaySignal]);

  // Smooth simulated playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const tick = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25 * speed;
        if (next >= activeRec.durationSec) {
          setIsPlaying(false);
          return activeRec.durationSec;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(tick);
  }, [isPlaying, speed, activeRec.durationSec]);

  const currentChapter = useMemo(() => {
    let found = activeRec.chapters[0];
    for (const ch of activeRec.chapters) {
      if (elapsed >= ch.startSec) found = ch;
    }
    return found;
  }, [activeRec, elapsed]);

  const progressPct = Math.min(100, (elapsed / activeRec.durationSec) * 100);

  const handleTogglePlay = () => {
    if (elapsed >= activeRec.durationSec) {
      setElapsed(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleSelectRec = (id: string) => {
    onSelectRecording(id);
    setElapsed(0);
    setIsPlaying(true);
  };

  return (
    <section id="interact" className="bg-white py-20 lg:py-28 border-b border-[#DCE4EE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C45100] mb-2.5">
            {UI_COPY.sections.interactKicker[lang]}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#002250] tracking-[-0.02em] leading-[1.15]">
            {UI_COPY.sections.interactTitle[lang]}
          </h2>
          <p className="mt-4 text-base text-[#3C506B] leading-relaxed">
            {UI_COPY.sections.interactSub[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Player Stage */}
          <div className="lg:col-span-8">
            <div className="relative rounded-lg overflow-hidden border border-[#D8E1EC] bg-[#002250] aspect-[16/9] select-none">
              {!thumbErrors[activeRec.id] ? (
                <img
                  src={activeRec.thumbnail}
                  alt={activeRec.title[lang]}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setThumbErrors((prev) => ({ ...prev, [activeRec.id]: true }))
                  }
                  className={`w-full h-full object-cover object-center transition-transform duration-1000 ease-out ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#001533] via-[#002250] to-[#003578]" />
              )}

              {/* Contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001533]/92 via-[#002250]/45 to-[#001533]/35" />

              {/* Top Walkthrough Metadata */}
              <div className="absolute top-0 inset-x-0 p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#FA7C19]">
                    {activeRec.moduleLabel} · {activeRec.durationText}
                  </div>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                    {activeRec.title[lang]}
                  </h3>
                </div>
                <div className="hidden sm:block text-right">
                  <div className="font-mono tabular-nums text-2xl font-semibold text-white">
                    {currentChapter.highlightMetric}
                  </div>
                  <div className="text-[11px] text-white/75">
                    {currentChapter.highlightLabel[lang]}
                  </div>
                </div>
              </div>

              {/* Center Play Button when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={`Play ${activeRec.title[lang]}`}
                  className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FA7C19] text-[#00183B] hover:bg-[#E06608] hover:text-white hover:scale-105 shadow-xl flex items-center justify-center transition-all duration-200"
                >
                  <Play className="w-7 h-7 fill-current ml-1" />
                </button>
              )}

              {/* Bottom Caption & Controls */}
              <div className="absolute bottom-0 inset-x-0 px-5 sm:px-6 pb-4 pt-6">
                {captionsOn && (
                  <p className="mb-3.5 text-sm sm:text-base font-medium text-white leading-snug max-w-2xl bg-[#060F1D]/70 backdrop-blur-sm px-3.5 py-2 rounded">
                    {currentChapter.caption[lang]}
                  </p>
                )}

                {/* Scrubber Track */}
                <div className="relative flex items-center h-4">
                  <input
                    type="range"
                    min={0}
                    max={activeRec.durationSec}
                    step={0.5}
                    value={elapsed}
                    onChange={(e) => setElapsed(Number(e.target.value))}
                    aria-label="Recording playback timeline"
                    className="w-full accent-[#FA7C19] h-1.5 cursor-pointer"
                  />
                </div>

                {/* Control Bar */}
                <div className="mt-2 flex items-center justify-between gap-4 text-xs text-white/85">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? 'Pause recording' : 'Play recording'}
                      className="w-8 h-8 rounded hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setElapsed(0);
                        setIsPlaying(true);
                      }}
                      aria-label="Restart recording"
                      className="w-8 h-8 rounded hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono tabular-nums text-white/80">
                      {formatTime(elapsed)} / {formatTime(activeRec.durationSec)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))
                      }
                      aria-label="Playback speed"
                      className="px-2 py-1 rounded font-mono tabular-nums hover:bg-white/15 transition-colors"
                    >
                      {speed}x
                    </button>
                    <button
                      type="button"
                      onClick={() => setCaptionsOn((c) => !c)}
                      aria-label="Toggle captions"
                      className={`px-2 py-1 rounded inline-flex items-center gap-1 transition-colors ${
                        captionsOn
                          ? 'bg-white/20 text-white'
                          : 'text-white/60 hover:bg-white/15'
                      }`}
                    >
                      <Subtitles className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">CC</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = RECORDINGS.findIndex((r) => r.id === activeRec.id);
                        const next = RECORDINGS[(idx + 1) % RECORDINGS.length];
                        handleSelectRec(next.id);
                      }}
                      aria-label="Next recording"
                      className="w-8 h-8 rounded hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white transition-colors"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle bottom progress indicator hairline */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                <div
                  className="h-full bg-[#FA7C19] transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Chapter Markers + Context Action */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div className="flex flex-wrap items-center gap-2">
                {activeRec.chapters.map((ch, idx) => {
                  const isCurrent = ch.startSec === currentChapter.startSec;
                  return (
                    <button
                      key={ch.startSec}
                      type="button"
                      onClick={() => {
                        setElapsed(ch.startSec);
                        setIsPlaying(true);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        isCurrent
                          ? 'bg-[#002250] text-white border-[#002250]'
                          : 'bg-[#F4F7FB] text-[#3C506B] border-[#D8E1EC] hover:text-[#002250]'
                      }`}
                    >
                      <span className={`font-mono tabular-nums mr-1.5 ${isCurrent ? 'text-[#FA7C19]' : 'opacity-75'}`}>
                        0{idx + 1}
                      </span>
                      {ch.label[lang]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onRequestDemo(`Walkthrough: ${activeRec.title.en}`)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C45100] hover:text-[#002250] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Request live walkthrough' : 'ライブデモを依頼'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Recording Playlist */}
          <div className="lg:col-span-4 border border-[#D8E1EC] rounded-lg divide-y divide-[#D8E1EC] overflow-hidden bg-white">
            {RECORDINGS.map((rec, idx) => {
              const active = rec.id === activeRec.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => handleSelectRec(rec.id)}
                  className={`w-full text-left p-4 flex items-start gap-3.5 transition-colors duration-150 ${
                    active ? 'bg-[#FFF6EE]' : 'hover:bg-[#F7F9FC]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-0.5 transition-colors ${
                      active
                        ? 'bg-[#FA7C19] text-[#00183B]'
                        : 'bg-[#F4F7FB] text-[#002250] border border-[#D8E1EC]'
                    }`}
                  >
                    {active && isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#5B6E87]">
                      <span className="truncate">
                        0{idx + 1} · {rec.moduleLabel}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {rec.durationText}
                      </span>
                    </div>
                    <div
                      className={`mt-1 text-sm font-semibold leading-snug ${
                        active ? 'text-[#C45100]' : 'text-[#002250]'
                      }`}
                    >
                      {rec.title[lang]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
