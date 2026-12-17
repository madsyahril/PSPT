import React from 'react';
import {
  Accessibility,
  Contrast,
  Moon,
  RotateCcw,
  Sun,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useUdl } from '../context/UdlContext';
import { NavSectionId, UdlTheme } from '../types/learning';

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'materi', label: 'Materi' },
  { id: 'kuis', label: 'Kuis Cepat' },
  { id: 'games', label: 'Mini-Game' },
  { id: 'kasus', label: 'Studi Kasus' },
  { id: 'rubrik', label: 'Rubrik' },
];

export const TopBar: React.FC = () => {
  const {
    theme,
    setTheme,
    fontSizePercent,
    increaseFont,
    decreaseFont,
    dyslexiaFont,
    toggleDyslexiaFont,
    transcriptOpen,
    setTranscriptOpen,
    isSpeaking,
    stopSpeech,
    speakText,
    activeSection,
    setActiveSection,
    xp,
    progressPercent,
    setResetModalOpen,
    udlBarExpanded,
    setUdlBarExpanded,
  } = useUdl();

  const handleNavClick = (id: NavSectionId) => {
    setActiveSection(id);
    const el = document.getElementById('workspace-utama');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const themeOptions: { id: UdlTheme; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'Terang', icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'dark', label: 'Gelap', icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'high-contrast', label: 'Kontras', icon: <Contrast className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  return (
    <div className="sticky top-0 z-40 no-print bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
      <a href="#workspace-utama" className="skip-link">
        Lewati langsung ke materi utama
      </a>

      {/* Zone 3-bagian Top Bar Contract */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          Tata Kamera PSPT
        </a>

        <nav
          aria-label="Navigasi utama pembelajaran"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[var(--accent-primary)] border-[var(--accent-primary)] font-semibold'
                    : 'border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-hairline)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setUdlBarExpanded(!udlBarExpanded)}
            aria-expanded={udlBarExpanded}
            aria-controls="udl-control-strip"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Accessibility className="w-4 h-4" aria-hidden="true" />
            <span>Aksesibilitas UDL</span>
          </button>
        </div>
      </header>

      {/* Mobile concise nav tabs inside compact strip */}
      <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 overflow-x-auto flex items-center gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Bilah Kontrol UDL Universal — selalu 1-klik di desktop, toggle di mobile agar sticky <= 15% */}
      <div
        id="udl-control-strip"
        className={`${
          udlBarExpanded ? 'block' : 'hidden lg:block'
        } border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Tema Kontras */}
          <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Pilihan mode kontras tampilan">
            <span className="text-[var(--text-muted)] font-medium mr-1">Tema:</span>
            {themeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                aria-pressed={theme === opt.id}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors min-h-[34px] ${
                  theme === opt.id
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] hover:opacity-90'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {/* Ukuran & Font Disleksia */}
          <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Pengaturan huruf dan disleksia">
            <button
              type="button"
              onClick={decreaseFont}
              aria-label="Perkecil ukuran teks"
              className="px-2.5 py-1.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] font-semibold whitespace-nowrap shrink-0 min-h-[34px]"
            >
              A-
            </button>
            <span className="font-mono-tech text-[var(--text-secondary)] px-1 tabular-nums">
              {fontSizePercent}%
            </span>
            <button
              type="button"
              onClick={increaseFont}
              aria-label="Perbesar ukuran teks"
              className="px-2.5 py-1.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] font-semibold whitespace-nowrap shrink-0 min-h-[34px]"
            >
              A+
            </button>
            <button
              type="button"
              onClick={toggleDyslexiaFont}
              aria-pressed={dyslexiaFont}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 min-h-[34px] ${
                dyslexiaFont
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
              }`}
            >
              <Type className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Font Disleksia</span>
            </button>
          </div>

          {/* Audio Narasi & Transkrip */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {isSpeaking ? (
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-rose-600 text-white font-semibold whitespace-nowrap shrink-0 min-h-[34px]"
              >
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hentikan Suara</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  speakText(
                    'Panduan Aksesibilitas Tata Kamera',
                    'Selamat datang di Media Pembelajaran Tata Kamera PSPT. Kamu dapat mengubah tema Terang, Gelap, atau Kontras Tinggi, memperbesar huruf, mengaktifkan Font Disleksia, serta menekan tombol Baca Keras pada setiap materi, soal kuis, maupun simulasi.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] font-medium whitespace-nowrap shrink-0 min-h-[34px]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Panduan</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setTranscriptOpen(!transcriptOpen)}
              aria-pressed={transcriptOpen}
              className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 min-h-[34px] ${
                transcriptOpen
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
              }`}
            >
              Transkrip Teks
            </button>
          </div>

          {/* Progres Belajar, XP & Reset Aman */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[var(--text-secondary)] font-mono-tech tabular-nums">
              <span>Progres {progressPercent}%</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[var(--text-primary)]">{xp} XP</span>
            </div>
            <div
              className="w-20 h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Persentase kemajuan belajar"
            >
              <div
                className="h-full bg-[var(--accent-primary)] transition-transform duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Atur ulang progres belajar"
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 min-h-[34px]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
