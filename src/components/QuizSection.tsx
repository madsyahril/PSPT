import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/assessmentsData';
import { useUdl } from '../context/UdlContext';

export const QuizSection: React.FC = () => {
  const { markCompleted, speakText } = useUdl();
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(300);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const selectedOpt = answers[currentIdx];
  const isAnswered = selectedOpt !== null;

  useEffect(() => {
    if (!timerEnabled || showSummary) return;
    if (secondsLeft <= 0) {
      setShowSummary(true);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, showSummary, secondsLeft]);

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    const next = [...answers];
    next[currentIdx] = optIdx;
    setAnswers(next);

    const isRight = optIdx === currentQ.correctIndex;
    speakText(
      isRight ? 'Jawaban Benar' : 'Jawaban Perlu Tinjauan',
      `${isRight ? 'Benar!' : 'Kurang tepat.'} ${currentQ.explanation}`
    );
  };

  const correctCount = answers.reduce<number>(
    (acc, ans, i) => (ans === QUIZ_QUESTIONS[i].correctIndex ? acc + 1 : acc),
    0
  );

  const handleFinishQuiz = () => {
    setShowSummary(true);
    markCompleted('quiz-done', 50);
  };

  const handleRestart = () => {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setCurrentIdx(0);
    setShowSummary(false);
    setSecondsLeft(300);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section aria-labelledby="judul-kuis" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Evaluasi Formatif · 10 Soal Pilihan Ganda · Umpan Balik Instan
          </p>
          <h2 id="judul-kuis" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            Kuis Cepat Tata Kamera
          </h2>
        </div>

        {/* Pengatur Timer Opsional (Prinsip UDL) */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => setTimerEnabled((prev) => !prev)}
            aria-pressed={timerEnabled}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors min-h-[40px] ${
              timerEnabled
                ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
            }`}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{timerEnabled ? `Timer Aktif (${formatTime(secondsLeft)})` : 'Timer: Nonaktif (UDL Bebas Waktu)'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] min-h-[40px]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi Kuis</span>
          </button>
        </div>
      </div>

      {!showSummary ? (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6">
          {/* Indikator Nomor Soal */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
              <span className="font-mono-tech font-bold text-[var(--text-primary)]">
                Soal {currentIdx + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span aria-hidden="true"> · </span>
              <span>Topik: {currentQ.topic}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                speakText(
                  `Soal ${currentIdx + 1}: ${currentQ.topic}`,
                  `${currentQ.question} Pilihan A: ${currentQ.options[0]}. Pilihan B: ${currentQ.options[1]}. Pilihan C: ${currentQ.options[2]}. Pilihan D: ${currentQ.options[3]}.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Baca Soal & Pilihan</span>
            </button>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
            {currentQ.question}
          </h3>

          {/* Pilihan Jawaban */}
          <div className="space-y-3" role="radiogroup" aria-label={`Pilihan jawaban soal ${currentIdx + 1}`}>
            {currentQ.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = selectedOpt === idx;
              const isCorrectOpt = idx === currentQ.correctIndex;

              let styleClass =
                'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]';
              if (isAnswered) {
                if (isCorrectOpt) {
                  styleClass =
                    'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-600';
                } else if (isSelected && !isCorrectOpt) {
                  styleClass =
                    'bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-rose-600';
                } else {
                  styleClass = 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-hairline)] opacity-75';
                }
              }

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 min-h-[52px] ${styleClass}`}
                >
                  <span className="text-sm sm:text-base leading-relaxed">
                    <strong className="font-mono-tech mr-2">{letter}.</strong>
                    {opt}
                  </span>
                  {isAnswered && isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Benar</span>
                    </span>
                  )}
                  {isAnswered && isSelected && !isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-300 shrink-0">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Keliru</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Instan */}
          {isAnswered && (
            <div
              role="status"
              className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {selectedOpt === currentQ.correctIndex
                    ? 'Tepat sekali! Penjelasan:'
                    : 'Belum tepat. Pelajari penjelasannya:'}
                </span>
                <button
                  type="button"
                  onClick={() => speakText(`Pembahasan Soal ${currentIdx + 1}`, currentQ.explanation)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Baca Penjelasan</span>
                </button>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Navigasi Soal */}
          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const ans = answers[idx];
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Lompat ke soal ${idx + 1}`}
                    className={`w-8 h-8 rounded-md text-xs font-mono-tech font-semibold border ${
                      currentIdx === idx
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                        : ans !== null
                        ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--text-muted)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] disabled:opacity-40"
              >
                Sebelumnya
              </button>
              {currentIdx < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
                >
                  Soal Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishQuiz}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Lihat Hasil Akhir
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Ulasan Skor & Jawaban Akhir */
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <p className="text-xs font-medium text-[var(--text-muted)]">Hasil Evaluasi Kuis Cepat</p>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mt-1 font-mono-tech tabular-nums">
                Skor Akhir: {correctCount * 10} / 100 ({correctCount} Benar)
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {correctCount >= 8
                  ? 'Capaian Sangat Mahir! Pemahaman konsep tata kamera kamu sangat kuat.'
                  : correctCount >= 6
                  ? 'Capaian Mahir! Tinjau kembali ulasan soal yang masih keliru di bawah.'
                  : 'Terus berlatih! Baca ulasan pembahasan dan ulangi modul terkait.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
            >
              Kerjakan Ulang Kuis
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-bold text-[var(--text-primary)]">Ulasan Seluruh Jawaban</h4>
            {QUIZ_QUESTIONS.map((q, idx) => {
              const userAns = answers[idx];
              const isOk = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tech font-semibold text-[var(--text-muted)]">
                      Soal {idx + 1} · {q.topic}
                    </span>
                    <span className={`font-bold ${isOk ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                      {isOk ? 'Benar' : 'Perlu Tinjauan'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{q.question}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Kunci Jawaban: </strong>
                    {q.options[q.correctIndex]}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
