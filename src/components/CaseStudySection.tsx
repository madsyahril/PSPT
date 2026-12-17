import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, Lightbulb, Volume2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/assessmentsData';
import { useUdl } from '../context/UdlContext';

const DRAFT_STORAGE_KEY = 'tata_kamera_case_drafts_v1';

export const CaseStudySection: React.FC = () => {
  const { markCompleted, speakText } = useUdl();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openModels, setOpenModels] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) setDrafts(JSON.parse(saved));
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleDraftChange = (id: string, value: string) => {
    const next = { ...drafts, [id]: value };
    setDrafts(next);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const handleToggleModel = (id: string) => {
    setOpenModels((prev) => {
      const nextVal = !prev[id];
      if (nextVal) {
        markCompleted(`case-${id}`, 20);
      }
      return { ...prev, [id]: nextVal };
    });
  };

  return (
    <section aria-labelledby="judul-studi-kasus" className="space-y-6">
      <div className="border-b border-[var(--border-hairline)] pb-5">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          Analisis & Pemecahan Masalah Produksi · 5 Studi Kasus Terbimbing
        </p>
        <h2 id="judul-studi-kasus" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
          Latihan Soal Studi Kasus PSPT
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-3xl">
          Tuliskan analisis solusi kamu pada kotak jawaban di bawah. Gunakan tombol <strong>Petunjuk (Scaffolding)</strong> bila membutuhkan arahan awal, lalu bandingkan dengan <strong>Kunci & Pembahasan Model</strong>.
        </p>
      </div>

      <div className="space-y-5">
        {CASE_STUDIES.map((cs) => {
          const hintVisible = !!openHints[cs.id];
          const modelVisible = !!openModels[cs.id];
          const draftVal = drafts[cs.id] || '';

          return (
            <article
              key={cs.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[var(--text-muted)]">{cs.contextLabel}</div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mt-0.5">{cs.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      cs.title,
                      `${cs.problemStatement} Pertanyaan pemandu: ${cs.guidingQuestions.join(' ')}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Baca Kasus</span>
                </button>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{cs.problemStatement}</p>

              <div className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1">Pertanyaan Pemandu:</div>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {cs.guidingQuestions.map((gq) => (
                    <li key={gq}>{gq}</li>
                  ))}
                </ul>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Jawaban Analisis Kamu (tersimpan otomatis di peramban):
                </span>
                <textarea
                  rows={3}
                  value={draftVal}
                  onChange={(e) => handleDraftChange(cs.id, e.target.value)}
                  placeholder="Tuliskan pilihan alat, alasan teknis, serta langkah keselamatan kerja..."
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpenHints((prev) => ({ ...prev, [cs.id]: !prev[cs.id] }))}
                  aria-expanded={hintVisible}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                >
                  <HelpCircle className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{hintVisible ? 'Sembunyikan Petunjuk' : 'Petunjuk / Scaffolding'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleModel(cs.id)}
                  aria-expanded={modelVisible}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
                >
                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                  <span>{modelVisible ? 'Tutup Pembahasan Model' : 'Kunci & Pembahasan Model (+20 XP)'}</span>
                </button>
              </div>

              {hintVisible && (
                <div className="p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs sm:text-sm text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Petunjuk: </strong>
                  {cs.scaffoldingHint}
                </div>
              )}

              {modelVisible && (
                <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      Kunci & Pembahasan Model
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(`Pembahasan ${cs.title}`, cs.modelAnswer)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Baca Pembahasan</span>
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cs.modelAnswer}
                  </p>
                  <div className="pt-2 border-t border-[var(--border-hairline)]">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      Poin Kunci yang Harus Ada dalam Jawabanmu:
                    </div>
                    <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                      {cs.keyChecklist.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
