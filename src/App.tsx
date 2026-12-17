import React from 'react';
import { Award, BookOpen, CheckCircle2, ClipboardCheck, Gamepad2, HelpCircle, Volume2 } from 'lucide-react';
import { UdlProvider, useUdl } from './context/UdlContext';
import { TopBar } from './components/TopBar';
import { UdlTranscriptBar } from './components/UdlTranscriptBar';
import { MediaBlock } from './components/MediaBlock';
import { ModuleExplorer } from './components/ModuleExplorer';
import { QuizSection } from './components/QuizSection';
import { GamesSection } from './components/GamesSection';
import { CaseStudySection } from './components/CaseStudySection';
import { RubricSection } from './components/RubricSection';
import { HERO_MEDIA } from './data/curriculumData';

const MainLearningApp: React.FC = () => {
  const { activeSection, setActiveSection, badges, xp, completedIds, speakText } = useUdl();

  const jumpTo = (sec: 'materi' | 'kuis' | 'games' | 'kasus' | 'rubrik') => {
    setActiveSection(sec);
    const el = document.getElementById('workspace-utama');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <TopBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Hero Broadcast Studio Split */}
        <section aria-labelledby="hero-title" className="space-y-6 no-print">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  SMK Program Keahlian PSPT · Fase F / Kelas XI · Universal Design for Learning
                </p>
                <h1
                  id="hero-title"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight"
                >
                  TATA KAMERA: Dari Obscura ke Layar Siaran — Belajar Visual untuk Semua
                </h1>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Kuasai evolusi kamera, perbedaan perangkat lapangan hingga studio siaran, mekanisme DSLR vs Mirrorless, segitiga eksposur, serta peralatan pendukung kamera dalam pengalaman belajar inklusif dengan narasi suara, transkrip sinkron, dan simulator interaktif.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpTo('materi')}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors min-h-[44px]"
                >
                  Mulai Belajar Modul 01
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo('games')}
                  className="px-4 py-2.5 text-sm font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:opacity-90 transition-colors min-h-[44px]"
                >
                  Buka Simulator & Game
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      'Pengantar Tata Kamera PSPT',
                      'TATA KAMERA: Dari Obscura ke Layar Siaran — Belajar Visual untuk Semua. Media pembelajaran ini dirancang untuk seluruh murid SMK PSPT kelas sebelas agar memahami sejarah kamera, jenis kamera siaran, peralatan produksi berita, DSLR dan mirrorless, serta alat pendukung kamera secara inklusif.'
                    )
                  }
                  aria-label="Bacakan pengantar halaman"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] min-h-[44px]"
                >
                  <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Dengarkan Pengantar</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaBlock
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                title="Set Studio Produksi Siaran Televisi Modern"
                visualDescription={HERO_MEDIA.visualDescription}
                aspectClass="aspect-video lg:h-[310px]"
              />
            </div>
          </div>

          {/* 4-Column Quick Navigation / Progress Strip below Hero Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => jumpTo('materi')}
              className="text-left p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>5 Modul Inti</span>
                <BookOpen className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div className="text-base font-bold text-[var(--text-primary)] mt-1">Materi Terstruktur</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1 font-mono-tech tabular-nums">
                {['mod-1', 'mod-2', 'mod-3', 'mod-4', 'mod-5'].filter((m) => completedIds.includes(m)).length} / 5 modul selesai
              </div>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('kuis')}
              className="text-left p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>10 Soal · Timer UDL</span>
                <HelpCircle className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div className="text-base font-bold text-[var(--text-primary)] mt-1">Kuis Cepat Siaran</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                {completedIds.includes('quiz-done') ? 'Sudah dikerjakan · Ulasan siap' : 'Uji pemahaman konsep'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('games')}
              className="text-left p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>2 Mini-Game Praktik</span>
                <Gamepad2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div className="text-base font-bold text-[var(--text-primary)] mt-1">Misi & Simulator</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                Misi Kru Berita & Kalibrasi Eksposur
              </div>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('rubrik')}
              className="text-left p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>4 Tingkat · Cetak/CSV</span>
                <ClipboardCheck className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div className="text-base font-bold text-[var(--text-primary)] mt-1">Rubrik & Studi Kasus</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1 font-mono-tech tabular-nums">
                Total capaian: {xp} XP
              </div>
            </button>
          </div>
        </section>

        {/* Lencana Pencapaian jika ada */}
        {badges.length > 0 && (
          <section
            aria-label="Lencana Pencapaian Belajar"
            className="no-print rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Award className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Lencana Tercapai:</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              {badges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{b}</span>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Workspace Utama */}
        <div id="workspace-utama" className="scroll-mt-28">
          {activeSection === 'materi' && <ModuleExplorer />}
          {activeSection === 'kuis' && <QuizSection />}
          {activeSection === 'games' && <GamesSection />}
          {activeSection === 'kasus' && <CaseStudySection />}
          {activeSection === 'rubrik' && <RubricSection />}
        </div>
      </main>

      <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span>
            Tata Kamera: Dari Obscura ke Layar Siaran · Produksi dan Siaran Program Televisi (PSPT) SMK Fase F
          </span>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => jumpTo('materi')} className="hover:text-[var(--text-primary)]">
              Materi
            </button>
            <button type="button" onClick={() => jumpTo('games')} className="hover:text-[var(--text-primary)]">
              Simulator
            </button>
            <button type="button" onClick={() => jumpTo('kasus')} className="hover:text-[var(--text-primary)]">
              Studi Kasus
            </button>
            <button type="button" onClick={() => jumpTo('rubrik')} className="hover:text-[var(--text-primary)]">
              Rubrik Penilaian
            </button>
          </div>
        </div>
      </footer>

      <UdlTranscriptBar />
    </div>
  );
};

export default function App() {
  return (
    <UdlProvider>
      <MainLearningApp />
    </UdlProvider>
  );
}
