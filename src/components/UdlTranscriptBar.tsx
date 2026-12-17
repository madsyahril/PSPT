import React from 'react';
import { FileText, Volume2, VolumeX, X } from 'lucide-react';
import { useUdl } from '../context/UdlContext';

export const UdlTranscriptBar: React.FC = () => {
  const {
    transcriptOpen,
    setTranscriptOpen,
    activeTranscriptTitle,
    activeTranscriptText,
    isSpeaking,
    speechRate,
    setSpeechRate,
    speakText,
    stopSpeech,
    resetModalOpen,
    setResetModalOpen,
    confirmResetProgress,
  } = useUdl();

  return (
    <>
      {transcriptOpen && (
        <aside
          aria-live="polite"
          aria-label="Kotak Transkrip Audio Sinkron"
          className="fixed bottom-4 right-4 left-4 md:left-auto md:w-[460px] z-50 no-print bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-4 shadow-xl"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)] truncate">
                {activeTranscriptTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setTranscriptOpen(false);
              }}
              aria-label="Tutup kotak transkrip"
              className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-h-36 overflow-y-auto pr-1">
            {activeTranscriptText}
          </p>

          <div className="mt-3 pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3 flex-wrap text-xs">
            <div className="flex items-center gap-2">
              {isSpeaking ? (
                <button
                  type="button"
                  onClick={stopSpeech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-600 text-white font-semibold"
                >
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Berhenti</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => speakText(activeTranscriptTitle, activeTranscriptText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-semibold"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Putar Ulang</span>
                </button>
              )}
              <span className="text-[var(--text-muted)]">
                {isSpeaking ? 'Sedang membacakan...' : 'Siap dibaca'}
              </span>
            </div>

            <label className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span>Kecepatan:</span>
              <select
                value={speechRate}
                onChange={(e) => setSpeechRate(Number(e.target.value))}
                aria-label="Kecepatan suara pembaca"
                className="px-2 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] font-mono-tech"
              >
                <option value={0.8}>0.8x</option>
                <option value={1}>1.0x</option>
                <option value={1.2}>1.2x</option>
              </select>
            </label>
          </div>
        </aside>
      )}

      {resetModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 no-print bg-black/60 flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 shadow-2xl">
            <h3 id="reset-dialog-title" className="text-lg font-bold text-[var(--text-primary)]">
              Atur Ulang Progres Belajar?
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Tindakan ini akan mengembalikan persentase modul selesai, poin XP, dan lencana pencapaian kembali ke nol. Pengaturan aksesibilitas (tema dan ukuran huruf) tetap tersimpan.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setResetModalOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)] bg-[var(--bg-subtle)]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmResetProgress}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              >
                Ya, Reset Progres
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
