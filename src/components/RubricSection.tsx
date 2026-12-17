import React, { useMemo, useState } from 'react';
import { Download, Printer, Volume2 } from 'lucide-react';
import { RUBRIC_DOMAINS, UDL_ACCOMMODATIONS } from '../data/assessmentsData';
import { useUdl } from '../context/UdlContext';

export const RubricSection: React.FC = () => {
  const { speakText } = useUdl();

  // Skor pilihan per kriteria untuk kalkulator penilaian guru/mandiri
  const [scores, setScores] = useState<Record<string, 1 | 2 | 3 | 4>>({
    p1: 3,
    p2: 3,
    k1: 3,
    k2: 3,
    s1: 4,
    s2: 4,
  });

  const weightedTotal = useMemo(() => {
    let total = 0;
    for (const domain of RUBRIC_DOMAINS) {
      const domainSum = domain.criteria.reduce((acc, c) => acc + (scores[c.id] || 3), 0);
      const domainMax = domain.criteria.length * 4;
      const domainPercent = (domainSum / domainMax) * domain.weightPercent;
      total += domainPercent;
    }
    return Math.round(total);
  }, [scores]);

  const predicate =
    weightedTotal >= 88
      ? 'Sangat Mahir'
      : weightedTotal >= 75
      ? 'Mahir'
      : weightedTotal >= 60
      ? 'Cukup / Berkembang'
      : 'Perlu Bimbingan';

  const handleDownloadCsv = () => {
    const rows = [
      ['Domain', 'Bobot (%)', 'Aspek Penilaian', 'Sangat Mahir (4)', 'Mahir (3)', 'Cukup / Berkembang (2)', 'Perlu Bimbingan (1)', 'Skor Terpilih'],
    ];
    for (const domain of RUBRIC_DOMAINS) {
      for (const c of domain.criteria) {
        rows.push([
          domain.title,
          String(domain.weightPercent),
          c.aspect,
          c.levels[4],
          c.levels[3],
          c.levels[2],
          c.levels[1],
          String(scores[c.id] || 3),
        ]);
      }
    }
    const csvContent = rows
      .map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'rubrik-penilaian-tata-kamera-pspt.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="judul-rubrik" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Asesmen Autentik & Inklusif SMK PSPT · 4 Tingkat Capaian
          </p>
          <h2 id="judul-rubrik" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            Rubrik Penilaian Lengkap & Pedoman UDL
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() =>
              speakText(
                'Ringkasan Rubrik Penilaian Tata Kamera',
                `Penilaian terdiri atas tiga ranah berbobot: Pengetahuan dan Pemahaman Konsep sebesar 30 persen, Keterampilan dan Simulasi Praktik sebesar 45 persen, serta Sikap Kerja, K3, dan Kolaborasi Inklusif sebesar 25 persen. Setiap aspek memiliki empat tingkat capaian: Sangat Mahir, Mahir, Cukup atau Berkembang, dan Perlu Bimbingan.`
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] min-h-[40px]"
          >
            <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Baca Ringkasan</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] min-h-[40px]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] min-h-[40px]"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Cetak Rubrik</span>
          </button>
        </div>
      </div>

      {/* Ringkasan Kalkulator Nilai Berbobot */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-center print-only-full">
        <div>
          <div className="text-xs text-[var(--text-muted)]">Simulasi Nilai Akhir</div>
          <div className="text-2xl font-bold font-mono-tech text-[var(--text-primary)] tabular-nums mt-0.5">
            {weightedTotal} / 100
          </div>
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">Predikat Capaian</div>
          <div className="text-lg font-bold text-[var(--accent-primary)] mt-0.5">{predicate}</div>
        </div>
        <div className="md:col-span-2 text-xs sm:text-sm text-[var(--text-secondary)]">
          Klik angka skor <strong className="text-[var(--text-primary)]">(4, 3, 2, atau 1)</strong> pada tiap baris aspek di bawah untuk menghitung nilai akhir terbobot secara otomatis (Pengetahuan 30% · Keterampilan 45% · Sikap & K3 25%).
        </div>
      </div>

      {/* 3 Tabel Ranah Rubrik */}
      <div className="space-y-6">
        {RUBRIC_DOMAINS.map((domain) => (
          <div
            key={domain.id}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4 print-only-full"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{domain.title}</h3>
              <span className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                Bobot Penilaian: {domain.weightPercent}%
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                    <th className="py-2.5 pr-4 w-48 font-semibold">Aspek Penilaian</th>
                    <th className="py-2.5 pr-3 font-semibold">Sangat Mahir (4)</th>
                    <th className="py-2.5 pr-3 font-semibold">Mahir (3)</th>
                    <th className="py-2.5 pr-3 font-semibold">Cukup / Berkembang (2)</th>
                    <th className="py-2.5 pr-3 font-semibold">Perlu Bimbingan (1)</th>
                    <th className="py-2.5 w-36 font-semibold no-print">Pilih Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)] text-[var(--text-secondary)]">
                  {domain.criteria.map((c) => {
                    const picked = scores[c.id] || 3;
                    return (
                      <tr key={c.id}>
                        <td className="py-3 pr-4 font-semibold text-[var(--text-primary)] align-top">
                          {c.aspect}
                        </td>
                        {([4, 3, 2, 1] as const).map((lvl) => (
                          <td
                            key={lvl}
                            className={`py-3 pr-3 align-top leading-relaxed ${
                              picked === lvl
                                ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] font-medium'
                                : ''
                            }`}
                          >
                            {c.levels[lvl]}
                          </td>
                        ))}
                        <td className="py-3 align-top no-print">
                          <div className="flex gap-1" role="group" aria-label={`Pilih skor untuk ${c.aspect}`}>
                            {([4, 3, 2, 1] as const).map((lvl) => (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => setScores((prev) => ({ ...prev, [c.id]: lvl }))}
                                aria-pressed={picked === lvl}
                                className={`w-8 h-8 rounded-md font-mono-tech text-xs font-bold border ${
                                  picked === lvl
                                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                                    : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                                }`}
                              >
                                {lvl}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Pedoman Adaptasi & Akomodasi Penilaian Inklusif */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4 print-only-full">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            Pedoman Adaptasi & Akomodasi Penilaian Inklusif (UDL)
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Penilaian tetap menjaga standar kompetensi keahlian PSPT dengan menyesuaikan cara penyampaian dan bentuk unjuk kerja bagi peserta didik beragam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UDL_ACCOMMODATIONS.map((acc) => (
            <div
              key={acc.profile}
              className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2"
            >
              <h4 className="text-sm font-bold text-[var(--text-primary)]">{acc.profile}</h4>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                {acc.adaptations.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
