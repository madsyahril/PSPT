import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Volume2,
} from 'lucide-react';
import {
  CAMERA_TYPES,
  CREW_ROLES,
  DSLR_MIRRORLESS_MEDIA,
  DSLR_VS_MIRRORLESS_SPECS,
  ENG_MEDIA,
  EXPOSURE_TRIANGLE_FACTS,
  HISTORY_ERAS,
  HISTORY_MEDIA,
  MOVEMENT_GUIDE,
  NEWS_GEAR_ITEMS,
  SUPPORT_GEAR_ITEMS,
} from '../data/curriculumData';
import { useUdl } from '../context/UdlContext';
import { MediaBlock } from './MediaBlock';

type ModuleIndex = 0 | 1 | 2 | 3 | 4;

const MODULE_TABS: { idx: ModuleIndex; id: string; short: string; title: string }[] = [
  { idx: 0, id: 'mod-1', short: '01. Sejarah Kamera', title: 'Sejarah Kamera: Dari Obscura ke 4K/PTZ' },
  { idx: 1, id: 'mod-2', short: '02. Jenis Kamera', title: 'Jenis-Jenis Kamera Produksi TV & Audio-Visual' },
  { idx: 2, id: 'mod-3', short: '03. Alat Berita ENG & Studio', title: 'Peralatan Produksi Berita (ENG & Studio)' },
  { idx: 3, id: 'mod-4', short: '04. DSLR vs Mirrorless', title: 'Kamera DSLR, Mirrorless & Segitiga Eksposur' },
  { idx: 4, id: 'mod-5', short: '05. Alat Pendukung', title: 'Peralatan Pendukung & Pergerakan Kamera' },
];

export const ModuleExplorer: React.FC = () => {
  const { completedIds, markCompleted, speakText } = useUdl();
  const [activeMod, setActiveMod] = useState<ModuleIndex>(0);

  // Modul 1 states
  const [selectedEraIdx, setSelectedEraIdx] = useState<number>(0);

  // Modul 2 states
  const [camFilter, setCamFilter] = useState<'semua' | 'lapangan' | 'studio' | 'sinema' | 'hibrida'>('semua');

  // Modul 3 states
  const [newsWorkflowMode, setNewsWorkflowMode] = useState<'eng' | 'studio'>('eng');
  const [gearGroupFilter, setGearGroupFilter] = useState<string>('semua');
  const [crewFilter, setCrewFilter] = useState<string>('semua');

  // Modul 4 states
  const [cutawayMode, setCutawayMode] = useState<'dslr' | 'mirrorless'>('dslr');
  const [showCutawayDesc, setShowCutawayDesc] = useState<boolean>(false);
  const [miniAperture, setMiniAperture] = useState<number>(2.8);
  const [miniShutter, setMiniShutter] = useState<number>(50);
  const [miniIso, setMiniIso] = useState<number>(400);

  // Modul 5 states
  const [selectedMoveIdx, setSelectedMoveIdx] = useState<number>(0);
  const [supportCat, setSupportCat] = useState<string>('semua');

  const currentModule = MODULE_TABS[activeMod];
  const isDone = completedIds.includes(currentModule.id);

  const selectedEra = HISTORY_ERAS[selectedEraIdx];

  const filteredCameras =
    camFilter === 'semua'
      ? CAMERA_TYPES
      : CAMERA_TYPES.filter((c) => c.category === camFilter);

  const filteredNewsGear =
    gearGroupFilter === 'semua'
      ? NEWS_GEAR_ITEMS
      : NEWS_GEAR_ITEMS.filter((g) => g.group === gearGroupFilter);

  const filteredCrew =
    crewFilter === 'semua'
      ? CREW_ROLES
      : CREW_ROLES.filter((r) => r.context === crewFilter);

  const filteredSupport =
    supportCat === 'semua'
      ? SUPPORT_GEAR_ITEMS
      : SUPPORT_GEAR_ITEMS.filter((s) => s.category === supportCat);

  const handleMarkDone = () => {
    markCompleted(currentModule.id, 30);
    speakText(
      'Modul Selesai',
      `Hebat! Kamu telah menyelesaikan ${currentModule.title} dan mendapatkan tambahan 30 poin XP.`
    );
  };

  return (
    <section aria-labelledby="judul-modul-inti" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Materi Inti Fase F · Kelas XI PSPT · 5 Modul Interaktif
          </p>
          <h2 id="judul-modul-inti" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            {currentModule.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Modul Selesai</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleMarkDone}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors min-h-[40px]"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Tandai Selesai (+30 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Selector 5 Modul */}
      <div
        role="tablist"
        aria-label="Pilih modul pembelajaran tata kamera"
        className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
      >
        {MODULE_TABS.map((tab) => {
          const active = activeMod === tab.idx;
          const done = completedIds.includes(tab.id);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveMod(tab.idx)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                active
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] shadow-sm font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{tab.short}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-label="Selesai" />}
            </button>
          );
        })}
      </div>

      {/* ================= MODUL 1: SEJARAH KAMERA ================= */}
      {activeMod === 0 && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <MediaBlock
                src={HISTORY_MEDIA.src}
                alt={HISTORY_MEDIA.alt}
                title="Evolusi Optik: Camera Obscura ke Kamera Siaran 4K"
                visualDescription={HISTORY_MEDIA.visualDescription}
              />
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Mengapa Mempelajari Sejarah Kamera?
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  Setiap kamera siaran 4K modern tetap bekerja dengan hukum optik dasar yang ditemukan pada <strong>Camera Obscura</strong>: mengendalikan cahaya masuk ke ruang gelap untuk membentuk gambar tajam. Memahami sejarahnya membantu juru kamera menguasai kendali bukaan, rana, dan sifat sensor.
                </p>
                <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] space-y-1.5">
                  <p><strong className="text-[var(--text-primary)]">Gunakan Panah / Klik:</strong> Pilih salah satu dari 6 era di garis waktu bawah untuk membandingkan prinsip kerja dan dampaknya pada televisi.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakText(
                    'Ringkasan Modul 1 Sejarah Kamera',
                    'Kamera berawal dari Camera Obscura yang diteliti Ibnu al-Haytham, berkembang menjadi kamera Pinhole, pelat Daguerreotype dan pita film seluloid, kamera video tabung elektronik untuk siaran televisi langsung, camcorder ENG portabel, hingga sensor CMOS 4K dan kamera PTZ modern.'
                  )
                }
                className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:opacity-90"
              >
                <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Baca Keras Ringkasan Modul 1</span>
              </button>
            </div>
          </div>

          {/* Garis Waktu Interaktif */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Garis Waktu Interaktif Perkembangan Kamera
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Pilih era atau gunakan tombol panah kiri/kanan pada papan ketik.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    `${selectedEra.title} (${selectedEra.yearRange})`,
                    `Pelopor: ${selectedEra.pioneer}. Prinsip kerja: ${selectedEra.principle} Dampak pada televisi dan sinematografi: ${selectedEra.tvImpact}`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Era Ini</span>
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Garis waktu sejarah kamera"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
            >
              {HISTORY_ERAS.map((era, idx) => {
                const active = selectedEraIdx === idx;
                return (
                  <button
                    key={era.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedEraIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') setSelectedEraIdx((idx + 1) % HISTORY_ERAS.length);
                      if (e.key === 'ArrowLeft')
                        setSelectedEraIdx((idx - 1 + HISTORY_ERAS.length) % HISTORY_ERAS.length);
                    }}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:opacity-90'
                    }`}
                  >
                    <div className="font-mono-tech text-[11px] opacity-85">{era.eraLabel} · {era.yearRange}</div>
                    <div className="text-xs font-bold mt-1 line-clamp-2">{era.title.split('(')[0].trim()}</div>
                  </button>
                );
              })}
            </div>

            {/* Detail Era Terpilih */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[var(--border-hairline)]">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    {selectedEra.eraLabel} · {selectedEra.yearRange} · Pelopor: {selectedEra.pioneer}
                  </div>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] mt-1">{selectedEra.title}</h4>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedEra.principle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <h5 className="text-xs font-bold text-[var(--text-primary)] mb-1.5">Kelebihan Utama</h5>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
                      {selectedEra.strengths.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[var(--text-primary)] mb-1.5">Keterbatasan</h5>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
                      {selectedEra.limitations.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)]">
                  <p className="text-xs sm:text-sm text-[var(--text-primary)]">
                    <strong>Dampak pada TV & Sinematografi: </strong>
                    <span className="text-[var(--text-secondary)]">{selectedEra.tvImpact}</span>
                  </p>
                </div>
              </div>

              {/* Diagram Optik SVG Interaktif */}
              <div className="lg:col-span-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-4 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] mb-2">
                    Skema Prinsip Kerja: {selectedEra.eraLabel}
                  </div>
                  <svg
                    viewBox="0 0 360 190"
                    className="w-full h-auto rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                    role="img"
                    aria-label={selectedEra.visualDescription}
                  >
                    {/* Subjek panah tegak */}
                    <line x1="35" y1="55" x2="35" y2="135" stroke="currentColor" strokeWidth="3" className="text-[var(--accent-primary)]" />
                    <polygon points="35,45 29,58 41,58" fill="currentColor" className="text-[var(--accent-primary)]" />
                    <text x="20" y="158" fontSize="11" fill="currentColor" className="text-[var(--text-secondary)]">Objek</text>

                    {/* Berkas cahaya menyilang */}
                    <line x1="35" y1="52" x2="295" y2="135" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />
                    <line x1="35" y1="135" x2="295" y2="52" stroke="#0EA5E9" strokeWidth="1.8" strokeDasharray="4 3" />

                    {/* Bodi Kamera */}
                    <rect x="135" y="38" width="175" height="114" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[var(--text-primary)]" />
                    {/* Bukaan / Lensa */}
                    <circle cx="135" cy="95" r={selectedEraIdx <= 1 ? 4 : 11} fill="var(--accent-primary)" />
                    <text x="112" y="172" fontSize="10" fill="currentColor" className="text-[var(--text-secondary)]">
                      {selectedEraIdx <= 1 ? 'Lubang Kecil' : selectedEraIdx <= 3 ? 'Lensa + Tabung/Film' : 'Lensa + Sensor CMOS'}
                    </text>

                    {/* Media tangkap */}
                    <rect x="292" y="48" width="8" height="94" fill="currentColor" className="text-[var(--accent-primary)]" />
                    <text x="258" y="172" fontSize="10" fill="currentColor" className="text-[var(--text-secondary)]">
                      {selectedEraIdx === 0
                        ? 'Proyeksi Terbalik'
                        : selectedEraIdx === 2
                        ? 'Film Seluloid'
                        : selectedEraIdx === 3
                        ? 'Tabung Elektronik'
                        : 'Sensor Digital'}
                    </text>
                  </svg>
                </div>
                <p className="mt-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)]">Deskripsi Skema: </strong>
                  {selectedEra.visualDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODUL 2: JENIS-JENIS KAMERA ================= */}
      {activeMod === 1 && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]" role="group" aria-label="Filter kategori kamera">
              {[
                { id: 'semua', label: 'Semua Kategori' },
                { id: 'lapangan', label: 'Lapangan (ENG)' },
                { id: 'studio', label: 'Studio & PTZ' },
                { id: 'sinema', label: 'Sinema' },
                { id: 'hibrida', label: 'DSLR & Mirrorless' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCamFilter(f.id as typeof camFilter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    camFilter === f.id
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                speakText(
                  'Jenis-Jenis Kamera Produksi Televisi',
                  'Dalam produksi siaran televisi terdapat enam kelompok kamera utama: Camcorder ENG untuk liputan berita lapangan cepat, Studio Camera dengan box lens dan CCU untuk siaran studio multi-kamera, Cinema Camera untuk film fiksi, DSLR dan Mirrorless hibrida untuk liputan ringkas, Action Cam untuk sudut ekstrem, serta PTZ dan Drone untuk kendali jarak jauh dan gambar udara.'
                )
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] shrink-0"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Baca Keras Ringkasan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCameras.map((cam) => (
              <article
                key={cam.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    {cam.categoryLabel} · {cam.sensorAndLens.split(',')[0]}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">{cam.name}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--text-primary)]">Ideal untuk: </strong>
                    {cam.idealUse}
                  </p>
                  <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                    <p className="font-semibold text-[var(--text-primary)]">Keunggulan:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {cam.advantages.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                    <p className="font-semibold text-[var(--text-primary)]">Batasan Teknis:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {cam.tradeoffs.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--text-muted)] truncate" title={cam.visualDescription}>
                    {cam.visualDescription}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        cam.name,
                        `${cam.name}, kategori ${cam.categoryLabel}. Ideal untuk ${cam.idealUse}. Keunggulan: ${cam.advantages.join(' ')} Deskripsi bentuk: ${cam.visualDescription}`
                      )
                    }
                    aria-label={`Bacakan informasi ${cam.name}`}
                    className="p-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-hairline)] shrink-0"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Panduan Keputusan Lapangan vs Studio */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 overflow-x-auto">
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-3">
              Perbandingan Cepat: Produksi Lapangan vs Produksi Studio
            </h3>
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                  <th className="py-2.5 pr-4 font-semibold">Kebutuhan Produksi</th>
                  <th className="py-2.5 pr-4 font-semibold">Pilihan Utama</th>
                  <th className="py-2.5 font-semibold">Alasan Teknis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-[var(--text-secondary)]">
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-primary)]">Berita Cepat / Breaking News</td>
                  <td className="py-2.5 pr-4">Camcorder ENG / Mirrorless</td>
                  <td className="py-2.5">Cepat dinyalakan, baterai portabel, kontrol audio langsung, tidak terikat kabel ruang kontrol.</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-primary)]">Program Berita / Talkshow Studio</td>
                  <td className="py-2.5 pr-4">Studio Camera (Box Lens + CCU)</td>
                  <td className="py-2.5">Warna antar-kamera dikendalikan seragam lewat CCU, ada lampu tally, interkom, dan teleprompter.</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-primary)]">Film Pendek / Iklan Sinematik</td>
                  <td className="py-2.5 pr-4">Cinema Camera / Mirrorless Full-Frame</td>
                  <td className="py-2.5">Dynamic range lebar (Log/RAW) dan kontrol kedalaman ruang (bokeh) menggunakan lensa prime sinema.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= MODUL 3: PERALATAN PRODUKSI BERITA (ENG & STUDIO) ================= */}
      {activeMod === 2 && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6">
              <MediaBlock
                src={ENG_MEDIA.src}
                alt={ENG_MEDIA.alt}
                title="Perlengkapan Peliputan Berita Lapangan (ENG Kit)"
                visualDescription={ENG_MEDIA.visualDescription}
                aspectClass="aspect-[4/3]"
              />
            </div>

            {/* Diagram Alur Kerja Interaktif ENG vs Studio */}
            <div className="lg:col-span-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Alur Sinyal: ENG Lapangan vs Studio Berita
                </h3>
                <div className="flex gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => setNewsWorkflowMode('eng')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md ${
                      newsWorkflowMode === 'eng'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Alur ENG Lapangan
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewsWorkflowMode('studio')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md ${
                      newsWorkflowMode === 'studio'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Alur Studio Berita
                  </button>
                </div>
              </div>

              {newsWorkflowMode === 'eng' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
                    {[
                      { step: '1. Tangkap', desc: 'Camcorder ENG + Lampu LED' },
                      { step: '2. Audio', desc: 'Mic Lavalier / Shotgun -> Mixer' },
                      { step: '3. Rekam', desc: 'Kartu SD / CFexpress' },
                      { step: '4. Kirim', desc: 'LiveU / Bonded Cellular ke Redaksi' },
                    ].map((node, i) => (
                      <div key={node.step} className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex flex-col items-center justify-center">
                        <span className="font-bold text-[var(--text-primary)]">{node.step}</span>
                        <span className="text-[var(--text-secondary)] mt-1">{node.desc}</span>
                        {i < 3 && <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-primary)] mt-1.5 sm:hidden" aria-hidden="true" />}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    Dalam <strong>Electronic News Gathering (ENG)</strong>, kru bekerja ringkas di lokasi kejadian. Sinyal video dan audio direkam langsung ke kartu memori berkecepatan tinggi atau dikirim secara langsung via perangkat transmisi seluler (LiveU) menuju ruang berita.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
                    {[
                      { step: '1. Naskah', desc: 'Teleprompter memantul ke penyiar' },
                      { step: '2. Kamera', desc: '3 Kamera Studio lewat kabel SDI / Fiber' },
                      { step: '3. Kontrol', desc: 'CCU samakan warna + Audio Mixer' },
                      { step: '4. Tayang', desc: 'Video Switcher pilih PGM On-Air' },
                    ].map((node, i) => (
                      <div key={node.step} className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex flex-col items-center justify-center">
                        <span className="font-bold text-[var(--text-primary)]">{node.step}</span>
                        <span className="text-[var(--text-secondary)] mt-1">{node.desc}</span>
                        {i < 3 && <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-primary)] mt-1.5 sm:hidden" aria-hidden="true" />}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    Di <strong>Studio Berita</strong>, setiap kamera mengirim sinyal SDI/serat optik ke ruang kontrol. Teknisi CCU menyeimbangkan warna kamera, sementara Pengarah Acara memilih kamera aktif melalui Video Switcher dan penyiar membaca naskah lewat Teleprompter.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  speakText(
                    newsWorkflowMode === 'eng' ? 'Alur Produksi ENG Lapangan' : 'Alur Produksi Studio Berita',
                    newsWorkflowMode === 'eng'
                      ? 'Alur ENG dimulai dari kamera berita dengan lampu LED, menerima suara dari mikrofon lavalier atau shotgun lewat mixer, disimpan ke kartu memori CFexpress atau SD, dan dikirim siaran langsung memakai LiveU.'
                      : 'Alur Studio Berita dimulai dari penyiar membaca teleprompter di depan kamera studio yang terhubung kabel SDI ke CCU untuk penyamaan warna, lalu dipilih penayangannya melalui Video Switcher di ruang kontrol.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Keras Alur Sinyal</span>
              </button>
            </div>
          </div>

          {/* Katalog Alat Produksi Berita */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Inventaris Alat Produksi Berita & Televisi
              </h3>
              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                {[
                  { id: 'semua', label: 'Semua' },
                  { id: 'kamera', label: 'Kamera' },
                  { id: 'audio', label: 'Audio' },
                  { id: 'cahaya', label: 'Cahaya' },
                  { id: 'studio', label: 'Studio' },
                  { id: 'transmisi', label: 'Transmisi' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGearGroupFilter(g.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                      gearGroupFilter === g.id
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNewsGear.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
                >
                  <div className="text-xs font-medium text-[var(--text-muted)]">{item.groupLabel}</div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">{item.name}</h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{item.role}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Dipakai saat: </strong>
                    {item.whenUsed}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-hairline)]">
                    <strong className="text-[var(--accent-primary)]">Tip Lapangan: </strong>
                    {item.keyTip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Peta Peran Kru */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Peta Peran Kru Saat Liputan Berita & Studio
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Koordinasi yang jelas mencegah kegagalan audio atau gambar terpotong saat breaking news.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                {['semua', 'Breaking News', 'Wawancara Lapangan', 'Studio Berita'].map((ctx) => (
                  <button
                    key={ctx}
                    type="button"
                    onClick={() => setCrewFilter(ctx)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                      crewFilter === ctx
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {ctx === 'semua' ? 'Semua Peran' : ctx}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCrew.map((role) => (
                <div
                  key={role.id}
                  className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2"
                >
                  <div className="text-xs font-medium text-[var(--text-muted)]">Konteks: {role.context}</div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">{role.roleName}</h4>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {role.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-[var(--text-primary)] pt-1">
                    <strong>Koordinasi: </strong>
                    <span className="text-[var(--text-secondary)]">{role.coordination}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= MODUL 4: DSLR VS MIRRORLESS & SEGITIGA EKSPOSUR ================= */}
      {activeMod === 3 && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5">
              <MediaBlock
                src={DSLR_MIRRORLESS_MEDIA.src}
                alt={DSLR_MIRRORLESS_MEDIA.alt}
                title="Perbandingan Fisik Bodi DSLR vs Mirrorless"
                visualDescription={DSLR_MIRRORLESS_MEDIA.visualDescription}
                aspectClass="aspect-[4/3]"
              />
            </div>

            {/* Diagram Penampang Internal Interaktif */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Diagram Penampang Internal: Jalur Cahaya
                </h3>
                <div className="flex gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => setCutawayMode('dslr')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                      cutawayMode === 'dslr'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Mode DSLR (Cermin OVF)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCutawayMode('mirrorless')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                      cutawayMode === 'mirrorless'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Mode Mirrorless (Tanpa Cermin)
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 480 210"
                className="w-full h-auto rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                role="img"
                aria-label={
                  cutawayMode === 'dslr'
                    ? 'Penampang kamera DSLR memperlihatkan cahaya dari lensa memantul ke cermin miring 45 derajat menuju pentaprisma dan jendela bidik optik di bagian atas.'
                    : 'Penampang kamera Mirrorless memperlihatkan cahaya dari lensa langsung jatuh lurus ke sensor digital tanpa cermin, lalu dikirim secara elektronik ke EVF.'
                }
              >
                {/* Bodi Kamera */}
                <rect
                  x={cutawayMode === 'dslr' ? 140 : 175}
                  y="55"
                  width={cutawayMode === 'dslr' ? 210 : 175}
                  height="125"
                  rx="8"
                  fill="var(--bg-surface)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-[var(--text-primary)]"
                />
                {/* Punuk Viewfinder */}
                <path
                  d={
                    cutawayMode === 'dslr'
                      ? 'M200,55 L220,22 L320,22 L345,55 Z'
                      : 'M245,55 L260,30 L330,30 L345,55 Z'
                  }
                  fill="var(--bg-surface)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-[var(--text-primary)]"
                />
                {/* Lensa */}
                <rect x="60" y="78" width="80" height="80" rx="4" fill="var(--bg-subtle)" stroke="currentColor" strokeWidth="2.5" className="text-[var(--text-primary)]" />
                {cutawayMode === 'mirrorless' && (
                  <rect x="140" y="78" width="35" height="80" fill="none" stroke="none" />
                )}

                {/* Sensor */}
                <rect x="330" y="75" width="8" height="85" fill="#0EA5E9" />
                <text x="360" y="122" fontSize="11" fontWeight="600" fill="currentColor" className="text-[var(--text-primary)]">
                  Sensor CMOS
                </text>

                {cutawayMode === 'dslr' ? (
                  <>
                    {/* Cermin 45 derajat */}
                    <line x1="215" y1="145" x2="275" y2="85" stroke="#F59E0B" strokeWidth="4" />
                    <text x="192" y="168" fontSize="10" fill="currentColor" className="text-[var(--text-secondary)]">
                      Cermin Pantul 45°
                    </text>
                    {/* Pentaprisma */}
                    <polygon points="232,50 250,28 308,28 305,52" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
                    <text x="235" y="18" fontSize="10" fill="currentColor" className="text-[var(--text-secondary)]">
                      Pentaprisma &rarr; OVF
                    </text>
                    {/* Sinar cahaya memantul */}
                    <line x1="20" y1="118" x2="245" y2="118" stroke="#F59E0B" strokeWidth="2.5" />
                    <line x1="245" y1="118" x2="245" y2="42" stroke="#F59E0B" strokeWidth="2.5" />
                    <line x1="245" y1="42" x2="365" y2="42" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 2" />
                    <text x="368" y="45" fontSize="11" fontWeight="600" fill="currentColor" className="text-[var(--text-primary)]">
                      Mata (OVF)
                    </text>
                  </>
                ) : (
                  <>
                    {/* Jalur cahaya langsung ke sensor */}
                    <line x1="20" y1="118" x2="330" y2="118" stroke="#0EA5E9" strokeWidth="3" />
                    <text x="188" y="106" fontSize="10" fill="#0EA5E9" fontWeight="600">
                      Cahaya langsung ke sensor
                    </text>
                    {/* Kabel sinyal elektronik ke EVF */}
                    <polyline points="334,75 334,42 365,42" fill="none" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
                    <text x="368" y="45" fontSize="11" fontWeight="600" fill="currentColor" className="text-[var(--text-primary)]">
                      Layar EVF
                    </text>
                    <text x="220" y="168" fontSize="10" fill="currentColor" className="text-[var(--text-secondary)]">
                      Bodi lebih tipis (tanpa kotak cermin)
                    </text>
                  </>
                )}
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowCutawayDesc((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showCutawayDesc ? 'Tutup Deskripsi Diagram' : 'Deskripsi Diagram'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      cutawayMode === 'dslr' ? 'Cara Kerja Penampang DSLR' : 'Cara Kerja Penampang Mirrorless',
                      cutawayMode === 'dslr'
                        ? 'Pada kamera DSLR, cahaya melewati lensa lalu dipantulkan ke atas oleh cermin miring 45 derajat menuju pentaprisma agar mata juru kamera melihat langsung melalui jendela bidik optik atau OVF. Saat merekam video, cermin ini naik sehingga OVF tertutup.'
                        : 'Pada kamera Mirrorless, tidak ada cermin pantul di dalam bodi. Cahaya langsung mengenai sensor CMOS secara terus-menerus, lalu sinyal digital dikirim ke jendela bidik elektronik atau EVF sehingga juru kamera bisa melihat pratinjau eksposur dan warna secara langsung.'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Baca Penjelasan Mekanisme</span>
                </button>
              </div>

              {showCutawayDesc && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] pt-2 border-t border-[var(--border-hairline)]">
                  {cutawayMode === 'dslr'
                    ? 'Diagram memperlihatkan lensa di sebelah kiri meneruskan garis sinar oranye ke cermin diagonal di tengah bodi, memantul ke atas menuju pentaprisma segitiga, lalu keluar ke mata pada Optical Viewfinder di kanan atas.'
                    : 'Diagram memperlihatkan bodi kamera yang lebih ramping tanpa cermin; garis sinar biru menembus lurus dari lensa ke sensor CMOS, kemudian garis sinyal hijau mengalir ke layar mungil Electronic Viewfinder (EVF) di atas.'}
                </p>
              )}
            </div>
          </div>

          {/* Tabel Perbandingan Teknis */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 overflow-x-auto">
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">
              Perbandingan Lengkap DSLR vs Mirrorless untuk Produksi Foto & TV
            </h3>
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                  <th className="py-2.5 pr-4 font-semibold">Aspek Teknis</th>
                  <th className="py-2.5 pr-4 font-semibold">Kamera DSLR</th>
                  <th className="py-2.5 pr-4 font-semibold">Kamera Mirrorless</th>
                  <th className="py-2.5 font-semibold">Dampak di Lapangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-[var(--text-secondary)]">
                {DSLR_VS_MIRRORLESS_SPECS.map((row) => (
                  <tr key={row.aspect}>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-primary)] align-top">{row.aspect}</td>
                    <td className="py-3 pr-4 align-top">{row.dslr}</td>
                    <td className="py-3 pr-4 align-top">{row.mirrorless}</td>
                    <td className="py-3 align-top">{row.productionImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Segitiga Eksposur Mini-Preview */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Eksposur Segitiga Dasar: Aperture, Shutter Speed & ISO
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Geser kontrol di bawah untuk melihat pengaruh langsung terhadap kecerahan, bokeh, gerak, dan noise.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    'Segitiga Eksposur Dasar',
                    'Segitiga eksposur terdiri dari tiga elemen: Aperture atau bukaan f-stop yang mengatur banyaknya cahaya dan kedalaman ruang bokeh, Shutter Speed yang mengatur lama cahaya masuk dan ketajaman gerak, serta ISO yang mengatur sensitivitas sensor terhadap cahaya dengan risiko munculnya bintik noise jika terlalu tinggi.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Konsep Eksposur</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {EXPOSURE_TRIANGLE_FACTS.map((fact) => (
                <div key={fact.id} className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2">
                  <div className="font-mono-tech text-xs text-[var(--accent-primary)] font-semibold">{fact.unit}</div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">{fact.name}</h4>
                  <p className="text-xs text-[var(--text-secondary)]">{fact.effectLight}</p>
                  <p className="text-xs text-[var(--text-primary)]">{fact.effectVisual}</p>
                </div>
              ))}
            </div>

            {/* Mini Interactive Control Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[var(--border-hairline)]">
              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                  <span>Aperture (Bukaan)</span>
                  <span className="font-mono-tech text-[var(--accent-primary)]">f/{miniAperture}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={[1.8, 2.8, 4, 8, 16].indexOf(miniAperture)}
                  onChange={(e) => setMiniAperture([1.8, 2.8, 4, 8, 16][Number(e.target.value)])}
                  className="w-full accent-[var(--accent-primary)]"
                />
                <span className="block text-[11px] text-[var(--text-secondary)]">
                  {miniAperture <= 2.8 ? 'Latar kabur (Bokeh kuat) · Cahaya banyak' : 'Ruang tajam luas · Cahaya lebih sedikit'}
                </span>
              </label>

              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                  <span>Shutter Speed</span>
                  <span className="font-mono-tech text-[var(--accent-primary)]">1/{miniShutter} dtk</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={[25, 50, 125, 500, 1000].indexOf(miniShutter)}
                  onChange={(e) => setMiniShutter([25, 50, 125, 500, 1000][Number(e.target.value)])}
                  className="w-full accent-[var(--accent-primary)]"
                />
                <span className="block text-[11px] text-[var(--text-secondary)]">
                  {miniShutter === 50 ? 'Standar video 25 fps alami (180°)' : miniShutter >= 500 ? 'Membekukan aksi cepat olahraga' : 'Gerak lebih berbayang / cahaya masuk lebih lama'}
                </span>
              </label>

              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                  <span>ISO Sensitivitas</span>
                  <span className="font-mono-tech text-[var(--accent-primary)]">ISO {miniIso}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={[100, 400, 800, 1600, 6400].indexOf(miniIso)}
                  onChange={(e) => setMiniIso([100, 400, 800, 1600, 6400][Number(e.target.value)])}
                  className="w-full accent-[var(--accent-primary)]"
                />
                <span className="block text-[11px] text-[var(--text-secondary)]">
                  {miniIso <= 400 ? 'Gambar bersih bebas bintik' : miniIso >= 3200 ? 'Cerah di gelap namun noise tinggi' : 'Seimbang untuk cahaya dalam ruangan'}
                </span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODUL 5: PERALATAN PENDUKUNG KAMERA ================= */}
      {activeMod === 4 && (
        <div className="space-y-8">
          {/* Pemilih Gerakan Kamera -> Alat Penyangga */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Panduan Memilih Penyangga Berdasarkan Gerakan Kamera
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Pilih jenis pergerakan kamera untuk melihat arti, penyangga terbaik, dan tips pengoperasiannya.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const m = MOVEMENT_GUIDE[selectedMoveIdx];
                  speakText(
                    `Gerakan ${m.movement}`,
                    `${m.movement} berarti ${m.meaning}. Alat penyangga terbaik adalah ${m.bestSupport}. Tips praktik: ${m.tip}`
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Panduan Gerakan</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {MOVEMENT_GUIDE.map((item, idx) => (
                <button
                  key={item.movement}
                  type="button"
                  onClick={() => setSelectedMoveIdx(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    selectedMoveIdx === idx
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-semibold'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                  }`}
                >
                  {item.movement}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-[var(--text-muted)] font-medium">Pengertian Gerakan</div>
                <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                  {MOVEMENT_GUIDE[selectedMoveIdx].meaning}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-muted)] font-medium">Alat Penyangga Terbaik</div>
                <div className="text-sm font-bold text-[var(--accent-primary)] mt-1">
                  {MOVEMENT_GUIDE[selectedMoveIdx].bestSupport}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-muted)] font-medium">Tips Eksekusi Halus</div>
                <div className="text-sm text-[var(--text-secondary)] mt-1">
                  {MOVEMENT_GUIDE[selectedMoveIdx].tip}
                </div>
              </div>
            </div>
          </div>

          {/* Katalog Alat Pendukung & K3 */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Katalog Peralatan Pendukung & Keselamatan Kerja (K3)
              </h3>
              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                {[
                  { id: 'semua', label: 'Semua Alat' },
                  { id: 'penyangga', label: 'Tripod & Monopod' },
                  { id: 'stabilizer', label: 'Gimbal' },
                  { id: 'gerakan', label: 'Slider / Dolly / Crane' },
                  { id: 'optik-daya', label: 'Monitor / Follow Focus / Daya' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSupportCat(c.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                      supportCat === c.id
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSupport.map((item) => (
                <article
                  key={item.id}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2.5"
                >
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    Gerakan: {item.recommendedMovements.join(' · ')}
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">{item.name}</h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--text-secondary)]">
                    <strong className="text-amber-700 dark:text-amber-400">Catatan K3 Alat: </strong>
                    {item.safetyNote}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
