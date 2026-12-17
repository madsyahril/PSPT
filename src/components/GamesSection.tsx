import React, { useState } from 'react';
import { CheckCircle2, Gamepad2, Sliders, Volume2, XCircle } from 'lucide-react';
import {
  calculateEvOffset,
  EXPOSURE_CHALLENGES,
  MISSION_GEAR_POOL,
  NEWS_MISSIONS,
} from '../data/assessmentsData';
import { useUdl } from '../context/UdlContext';

export const GamesSection: React.FC = () => {
  const { markCompleted, speakText } = useUdl();
  const [activeGame, setActiveGame] = useState<'misi' | 'simulator'>('misi');

  // Game 1: Misi Kru Berita states
  const [missionIdx, setMissionIdx] = useState<number>(0);
  const [camPick, setCamPick] = useState<string>('');
  const [audioPick, setAudioPick] = useState<string>('');
  const [extraPick, setExtraPick] = useState<string>('');
  const [supportPick, setSupportPick] = useState<string>('');
  const [missionResult, setMissionResult] = useState<{
    score: number;
    details: string[];
    passed: boolean;
  } | null>(null);

  // Game 2: Simulator Eksposur & Penyangga states
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [aperture, setAperture] = useState<number>(2.8);
  const [shutterDenom, setShutterDenom] = useState<number>(50);
  const [iso, setIso] = useState<number>(400);
  const [support, setSupport] = useState<'handheld' | 'monopod' | 'tripod' | 'gimbal'>('tripod');
  const [challengeFeedback, setChallengeFeedback] = useState<{
    passed: boolean;
    feedback: string;
  } | null>(null);

  const mission = NEWS_MISSIONS[missionIdx];
  const challenge = EXPOSURE_CHALLENGES[challengeIdx];

  const handleEvaluateMission = () => {
    const req = mission.requiredChoices;
    const checks = [
      { ok: camPick === req.camera, label: 'Kamera' },
      { ok: audioPick === req.audio, label: 'Mikrofon' },
      { ok: extraPick === req.lightingOrTransmission, label: 'Lampu / Transmisi / Studio' },
      { ok: supportPick === req.support, label: 'Alat Penyangga' },
    ];
    const score = checks.filter((c) => c.ok).length;
    const passed = score === 4;
    const details = checks.map((c) =>
      c.ok ? `${c.label}: Tepat` : `${c.label}: Kurang sesuai dengan skenario ini`
    );
    setMissionResult({ score, details, passed });

    if (passed) {
      markCompleted('game-1', 40);
    }
    speakText(
      passed ? `Misi ${missionIdx + 1} Berhasil` : `Evaluasi Misi ${missionIdx + 1}`,
      passed
        ? `Luar biasa! Seluruh perlengkapan tepat. ${mission.idealReasoning}`
        : `Skor kamu ${score} dari 4 alat. ${mission.idealReasoning}`
    );
  };

  const handleSelectMission = (idx: number) => {
    setMissionIdx(idx);
    setCamPick('');
    setAudioPick('');
    setExtraPick('');
    setSupportPick('');
    setMissionResult(null);
  };

  // Simulator Calculations
  const evOffset = calculateEvOffset(challenge.scene, aperture, shutterDenom, iso);
  const brightnessCss = Math.max(0.28, Math.min(2.1, 1 + evOffset * 0.28));
  const bgBlurPx = aperture <= 2.0 ? 8 : aperture <= 2.8 ? 5 : aperture <= 4 ? 2.5 : 0.4;
  const isoNoiseOpacity = iso >= 6400 ? 0.35 : iso >= 1600 ? 0.16 : iso >= 800 ? 0.08 : 0.02;
  const isMotionActionScene = challenge.scene === 'olahraga-cepat' || challenge.scene === 'wawancara-jalan';
  const motionBlurPx = isMotionActionScene && shutterDenom < 125 ? 4 : isMotionActionScene && shutterDenom < 250 ? 1.5 : 0;
  const stabilityRisk =
    support === 'handheld' && (shutterDenom <= 50 || challenge.scene === 'wawancara-jalan')
      ? 'Goyang Tinggi (Handheld)'
      : support === 'monopod' && challenge.scene === 'wawancara-jalan'
      ? 'Agak Berayun (Monopod)'
      : 'Stabil & Layak Siar';

  const exposureLabel =
    evOffset > 0.8
      ? `Overexposed (+${evOffset.toFixed(1)} EV)`
      : evOffset < -0.8
      ? `Underexposed (${evOffset.toFixed(1)} EV)`
      : `Seimbang (${evOffset >= 0 ? '+' : ''}${evOffset.toFixed(1)} EV)`;

  const simVisualDescription = `Pratinjau kamera pada adegan ${challenge.title}. Kecerahan gambar saat ini berstatus ${exposureLabel}. Bukaan lensa f/${aperture} membuat latar belakang ${
    bgBlurPx >= 5 ? 'kabur lembut (bokeh kuat)' : 'cukup tajam hingga latar belakang'
  }. Kecepatan rana 1/${shutterDenom} detik membuat gerakan ${
    motionBlurPx > 0 ? 'agak berbayang (motion blur)' : 'tampak tajam dan terkendali'
  }. Sensitivitas ISO ${iso} memberikan tingkat noise ${
    iso >= 3200 ? 'tinggi/berbintik' : 'rendah dan bersih'
  }. Penyangga ${support} menghasilkan status kestabilan: ${stabilityRisk}.`;

  const handleCheckChallenge = () => {
    const res = challenge.check({ aperture, shutterDenom, iso, support });
    setChallengeFeedback(res);
    if (res.passed) {
      markCompleted('game-2', 40);
    }
    speakText(res.passed ? 'Kalibrasi Berhasil' : 'Saran Kalibrasi', res.feedback);
  };

  return (
    <section aria-labelledby="judul-games" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Gamifikasi & Simulasi Praktik · 2 Mini-Game Interaktif
          </p>
          <h2 id="judul-games" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            Arena Latihan & Simulator Tata Kamera
          </h2>
        </div>

        <div className="flex gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setActiveGame('misi')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 ${
              activeGame === 'misi'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
            <span>Game 1: Misi Kru Berita</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveGame('simulator')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 ${
              activeGame === 'simulator'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Sliders className="w-4 h-4" aria-hidden="true" />
            <span>Game 2: Simulator Eksposur</span>
          </button>
        </div>
      </div>

      {/* ================= GAME 1: MISI KRU BERITA ================= */}
      {activeGame === 'misi' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {NEWS_MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMission(idx)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors ${
                  missionIdx === idx
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                }`}
              >
                Misi {idx + 1}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="text-xs font-medium text-[var(--text-muted)]">{mission.environmentTag}</div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{mission.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{mission.scenario}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(mission.title, `${mission.scenario} ${mission.visualDescription}`)
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Baca Skenario</span>
              </button>
            </div>

            {/* 4 Slot Pilihan Alat */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Kamera */}
              <fieldset className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2.5">
                <legend className="text-xs font-bold text-[var(--text-primary)] px-1">
                  1. Pilih Kamera Utama
                </legend>
                {MISSION_GEAR_POOL.cameras.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCamPick(opt.id)}
                    aria-pressed={camPick === opt.id}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                      camPick === opt.id
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </fieldset>

              {/* Audio */}
              <fieldset className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2.5">
                <legend className="text-xs font-bold text-[var(--text-primary)] px-1">
                  2. Pilih Mikrofon / Audio
                </legend>
                {MISSION_GEAR_POOL.audios.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAudioPick(opt.id)}
                    aria-pressed={audioPick === opt.id}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                      audioPick === opt.id
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </fieldset>

              {/* Lampu / Transmisi / Studio */}
              <fieldset className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2.5">
                <legend className="text-xs font-bold text-[var(--text-primary)] px-1">
                  3. Pilih Lampu / Transmisi / Studio
                </legend>
                {MISSION_GEAR_POOL.extras.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setExtraPick(opt.id)}
                    aria-pressed={extraPick === opt.id}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                      extraPick === opt.id
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </fieldset>

              {/* Penyangga */}
              <fieldset className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2.5">
                <legend className="text-xs font-bold text-[var(--text-primary)] px-1">
                  4. Pilih Alat Penyangga Kamera
                </legend>
                {MISSION_GEAR_POOL.supports.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSupportPick(opt.id)}
                    aria-pressed={supportPick === opt.id}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                      supportPick === opt.id
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </fieldset>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={!camPick || !audioPick || !extraPick || !supportPick}
                onClick={handleEvaluateMission}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] disabled:opacity-40"
              >
                Uji Perlengkapan Kru (+40 XP)
              </button>
              <span className="text-xs text-[var(--text-muted)]">
                Pilih semua 4 kategori alat untuk menguji kecocokan misi.
              </span>
            </div>

            {missionResult && (
              <div
                role="status"
                className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-2.5"
              >
                <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                  {missionResult.passed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  )}
                  <span>
                    Hasil Evaluasi: {missionResult.score} / 4 Alat Tepat
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[var(--text-secondary)]">
                  {missionResult.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] pt-2 border-t border-[var(--border-hairline)]">
                  <strong>Analisis Produksi: </strong>
                  <span className="text-[var(--text-secondary)]">{mission.idealReasoning}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= GAME 2: SIMULATOR EKSPOSUR & PENYANGGA ================= */}
      {activeGame === 'simulator' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {EXPOSURE_CHALLENGES.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setChallengeIdx(idx);
                  setChallengeFeedback(null);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  challengeIdx === idx
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                }`}
              >
                Tantangan {idx + 1}
              </button>
            ))}
          </div>

          {/* 2-Zone Sandbox Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Zone (60%+): Live Broadcast Viewfinder Stage */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Jendela Bidik Kamera (Live Viewfinder)
                </h3>
                <button
                  type="button"
                  onClick={() => speakText(`Deskripsi Simulasi: ${challenge.title}`, simVisualDescription)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Baca Hasil Gambar</span>
                </button>
              </div>

              {/* Viewfinder Viewport */}
              <div className="relative rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-slate-950 aspect-video select-none">
                {/* Scene Layer dengan Filter Eksposur & Bokeh */}
                <div
                  className="w-full h-full relative transition-all duration-200"
                  style={{
                    filter: `brightness(${brightnessCss})`,
                    transform:
                      support === 'handheld' && challenge.scene === 'wawancara-jalan'
                        ? 'rotate(-1.5deg) translateY(2px)'
                        : 'none',
                  }}
                >
                  {/* Latar Belakang terpengaruh Aperture Blur */}
                  <svg
                    viewBox="0 0 640 360"
                    className="w-full h-full absolute inset-0"
                    style={{ filter: `blur(${bgBlurPx}px)` }}
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="skySim" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor={challenge.scene === 'liputan-malam' ? '#090D16' : '#1E3A5F'}
                        />
                        <stop
                          offset="100%"
                          stopColor={challenge.scene === 'liputan-malam' ? '#1E293B' : '#3B82F6'}
                        />
                      </linearGradient>
                    </defs>
                    <rect width="640" height="360" fill="url(#skySim)" />
                    {/* Latar Gedung / Lampu Studio */}
                    <rect x="40" y="130" width="90" height="230" fill="#1E293B" />
                    <rect x="150" y="100" width="110" height="260" fill="#334155" />
                    <rect x="430" y="115" width="120" height="245" fill="#1E293B" />
                    <circle cx="95" cy="95" r="24" fill="#FDE047" opacity="0.7" />
                    <circle cx="520" cy="85" r="30" fill="#38BDF8" opacity="0.6" />
                    <rect x="0" y="290" width="640" height="70" fill="#0F172A" />
                  </svg>

                  {/* Subjek Utama di Tengah (Tajam, terpengaruh Motion Blur) */}
                  <svg
                    viewBox="0 0 640 360"
                    className="w-full h-full relative z-10"
                    style={{ filter: `blur(${motionBlurPx}px)` }}
                    aria-hidden="true"
                  >
                    {/* Reporter / Atlet */}
                    <circle cx="320" cy="145" r="38" fill="#E2A87E" />
                    <path d="M250,330 C250,235 390,235 390,330 Z" fill="#0284C7" />
                    {/* Mikrofon Clip-On */}
                    <rect x="332" y="220" width="8" height="16" rx="2" fill="#0F172A" />
                    {/* Bola / Elemen Gerak untuk Olahraga */}
                    {challenge.scene === 'olahraga-cepat' && (
                      <circle cx="445" cy="195" r="20" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
                    )}
                  </svg>

                  {/* Simulasi ISO Grain Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none z-20"
                    style={{
                      opacity: isoNoiseOpacity,
                      backgroundImage:
                        'radial-gradient(#ffffff 1px, transparent 0), radial-gradient(#000000 1px, transparent 0)',
                      backgroundSize: '4px 4px',
                      backgroundPosition: '0 0, 2px 2px',
                    }}
                  />
                </div>

                {/* Rule-of-Thirds Grid & HUD Camera Overlay */}
                <div className="absolute inset-0 pointer-events-none z-30 p-3 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech bg-black/55 px-2.5 py-1 rounded">
                    <span>REC · 25fps</span>
                    <span>f/{aperture} · 1/{shutterDenom}s · ISO {iso}</span>
                    <span>EV {evOffset >= 0 ? '+' : ''}{evOffset.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono-tech bg-black/55 px-2.5 py-1 rounded">
                    <span>Penyangga: {support.toUpperCase()}</span>
                    <span>{stabilityRisk}</span>
                  </div>
                </div>
              </div>

              {/* Indikator Metrik & Deskripsi Teks Sinkron */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <div className="text-[var(--text-muted)]">Eksposur</div>
                  <div className="font-mono-tech font-bold text-[var(--text-primary)] mt-0.5">{exposureLabel}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <div className="text-[var(--text-muted)]">Depth of Field</div>
                  <div className="font-bold text-[var(--text-primary)] mt-0.5">
                    {aperture <= 2.8 ? 'Sempit (Bokeh)' : 'Luas (Tajam)'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <div className="text-[var(--text-muted)]">Gerak Subjek</div>
                  <div className="font-bold text-[var(--text-primary)] mt-0.5">
                    {motionBlurPx > 0 ? 'Agak Kabur' : shutterDenom === 50 ? 'Alami 180°' : 'Beku Tajam'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                  <div className="text-[var(--text-muted)]">Kualitas Noise</div>
                  <div className="font-bold text-[var(--text-primary)] mt-0.5">
                    {iso <= 400 ? 'Sangat Bersih' : iso >= 3200 ? 'Noise Tinggi' : 'Sedang'}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)] pt-3">
                <strong className="text-[var(--text-primary)]">Deskripsi Visual Simulasi: </strong>
                {simVisualDescription}
              </p>
            </div>

            {/* Right Zone: Parameter Controls & Challenge Verification */}
            <div className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-5">
              <div>
                <div className="text-xs font-medium text-[var(--text-muted)]">Target Misi Kalibrasi</div>
                <h4 className="text-base font-bold text-[var(--text-primary)] mt-0.5">{challenge.title}</h4>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                  {challenge.targetBrief}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
                {/* Aperture */}
                <label className="block space-y-1">
                  <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                    <span>Aperture (f-stop)</span>
                    <span className="font-mono-tech text-[var(--accent-primary)]">f/{aperture}</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={[1.8, 2.8, 4, 5.6, 8, 16].indexOf(aperture)}
                    onChange={(e) => setAperture([1.8, 2.8, 4, 5.6, 8, 16][Number(e.target.value)])}
                    className="w-full accent-[var(--accent-primary)]"
                  />
                </label>

                {/* Shutter Speed */}
                <label className="block space-y-1">
                  <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                    <span>Shutter Speed (Kecepatan Rana)</span>
                    <span className="font-mono-tech text-[var(--accent-primary)]">1/{shutterDenom} detik</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={[25, 50, 125, 250, 500, 1000].indexOf(shutterDenom)}
                    onChange={(e) => setShutterDenom([25, 50, 125, 250, 500, 1000][Number(e.target.value)])}
                    className="w-full accent-[var(--accent-primary)]"
                  />
                </label>

                {/* ISO */}
                <label className="block space-y-1">
                  <span className="flex justify-between text-xs font-semibold text-[var(--text-primary)]">
                    <span>ISO (Sensitivitas Sensor)</span>
                    <span className="font-mono-tech text-[var(--accent-primary)]">ISO {iso}</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={[100, 400, 800, 1600, 3200, 6400].indexOf(iso)}
                    onChange={(e) => setIso([100, 400, 800, 1600, 3200, 6400][Number(e.target.value)])}
                    className="w-full accent-[var(--accent-primary)]"
                  />
                </label>

                {/* Support Gear */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[var(--text-primary)]">
                    Peralatan Penyangga Kamera
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'handheld', label: 'Handheld (Tangan)' },
                      { id: 'monopod', label: 'Monopod' },
                      { id: 'tripod', label: 'Tripod Fluid Head' },
                      { id: 'gimbal', label: 'Gimbal 3-Axis' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSupport(s.id as typeof support)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border ${
                          support === s.id
                            ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)] font-semibold'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckChallenge}
                className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
              >
                Periksa Hasil Kalibrasi (+40 XP)
              </button>

              {challengeFeedback && (
                <div
                  role="status"
                  className={`p-3.5 rounded-lg border text-xs sm:text-sm ${
                    challengeFeedback.passed
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/60 border-amber-600 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <strong>{challengeFeedback.passed ? 'Lolos Uji Siar: ' : 'Perlu Penyesuaian: '}</strong>
                  {challengeFeedback.feedback}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
