import {
  CaseStudyItem,
  ExposureChallenge,
  NewsMission,
  QuizQuestion,
  RubricDomain,
} from '../types/learning';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Sejarah Kamera',
    question:
      'Apa sifat utama bayangan yang diproyeksikan oleh Camera Obscura sebelum adanya bahan kimia perekam?',
    options: [
      'Tegak lurus dan berwarna negatif',
      'Terbalik atas-bawah dan kiri-kanan pada dinding seberang',
      'Sudah tersimpan permanen di pelat tembaga',
      'Hanya terlihat menggunakan listrik tabung vakum',
    ],
    correctIndex: 1,
    explanation:
      'Karena cahaya merambat lurus menembus lubang kecil (pinhole), sinar dari bagian atas objek jatuh di bagian bawah bidang proyeksi sehingga gambar tampak terbalik.',
  },
  {
    id: 'q2',
    topic: 'Sejarah Kamera',
    question:
      'Inovasi apa yang memungkinkan stasiun televisi menayangkan peristiwa secara langsung (live) pada dekade 1930–1970-an?',
    options: [
      'Pita film seluloid 35mm',
      'Daguerreotype berlapis perak',
      'Kamera video tabung elektronik (Iconoscope / Plumbicon)',
      'Kartu memori SDHC berkecepatan tinggi',
    ],
    correctIndex: 2,
    explanation:
      'Kamera video tabung mengubah cahaya menjadi sinyal listrik secara waktu nyata tanpa perlu proses cuci cetak kimia seperti film seluloid.',
  },
  {
    id: 'q3',
    topic: 'Jenis Kamera',
    question:
      'Mengapa kamera studio televisi menggunakan koneksi ke CCU (Camera Control Unit) di ruang kontrol?',
    options: [
      'Agar kamera bisa terbang di udara tanpa baterai',
      'Untuk menyeragamkan warna, eksposur, dan sinyal antar-kamera selama siaran langsung multi-kamera',
      'Untuk menggantikan fungsi mikrofon pada penyiar',
      'Agar lensa tidak perlu dibersihkan setelah siaran',
    ],
    correctIndex: 1,
    explanation:
      'CCU memungkinkan teknisi video (video engineer) menyamakan warna, kontras, dan tingkat kecerahan seluruh kamera studio sehingga perpindahan gambar terasa mulus.',
  },
  {
    id: 'q4',
    topic: 'Jenis Kamera',
    question:
      'Jenis kamera mana yang paling efisien dibawa oleh satu jurnalis video untuk peliputan berita cepat dengan kontrol audio XLR langsung di bodi?',
    options: [
      'Studio Camera dengan box lens 100x',
      'Action Cam tanpa layar',
      'Camcorder ENG (Electronic News Gathering)',
      'Kamera Pinhole kayu',
    ],
    correctIndex: 2,
    explanation:
      'Camcorder ENG dirancang seimbang untuk liputan lapangan cepat dengan zoom servo, ND filter internal, serta input audio XLR profesional langsung di bodi.',
  },
  {
    id: 'q5',
    topic: 'Peralatan Produksi Berita',
    question:
      'Saat mewawancarai satu narasumber di pinggir jalan raya yang ramai, mikrofon apa yang paling tepat agar suara tetap fokus dan jelas?',
    options: [
      'Mikrofon internal di bagian atas bodi kamera',
      'Mikrofon Lavalier (clip-on) yang dipasang 15–20 cm di bawah dagu narasumber',
      'Mikrofon tanpa pelindung angin diletakkan 3 meter dari narasumber',
      'Mengandalkan suara dari teleprompter studio',
    ],
    correctIndex: 1,
    explanation:
      'Mikrofon lavalier berada sangat dekat dengan sumber suara (mulut narasumber) sehingga rasio suara utama jauh lebih kuat dibanding kebisingan lalu lintas.',
  },
  {
    id: 'q6',
    topic: 'Peralatan Produksi Berita',
    question:
      'Apa fungsi utama kaca semi-transparan pada Teleprompter di depan lensa kamera berita studio?',
    options: [
      'Memperbesar pembesaran lensa hingga dua kali lipat',
      'Memantulkan teks naskah ke arah pembaca berita sambil tetap membiarkan lensa merekam wajahnya secara lurus',
      'Menyaring cahaya matahari agar tidak masuk ke studio',
      'Mengganti warna latar belakang hijau menjadi ruang redaksi',
    ],
    correctIndex: 1,
    explanation:
      'Kaca beam-splitter teleprompter memantulkan teks dari monitor bawah ke mata penyiar sementara lensa kamera menembus dari belakang kaca tanpa terlihat teksnya.',
  },
  {
    id: 'q7',
    topic: 'DSLR vs Mirrorless',
    question:
      'Perbedaan mekanis paling mendasar antara kamera DSLR dan Mirrorless terletak pada...',
    options: [
      'DSLR memiliki cermin pantul & prisma optik (OVF), sedangkan Mirrorless membiarkan cahaya langsung ke sensor dan menampilkannya di EVF',
      'DSLR tidak bisa mengganti lensa, sedangkan Mirrorless bisa',
      'Mirrorless hanya bisa memotret hitam putih',
      'DSLR menggunakan pita kaset MiniDV di dalam bodinya',
    ],
    correctIndex: 0,
    explanation:
      'Sesuai namanya, Mirrorless menghilangkan kotak cermin mekanis (reflex mirror) sehingga bodi lebih ringkas dan jendela bidik elektronik (EVF) menampilkan pratinjau eksposur secara langsung.',
  },
  {
    id: 'q8',
    topic: 'DSLR vs Mirrorless',
    question:
      'Jika kru merekam video pada frame rate 25 fps, berapa kecepatan rana (shutter speed) standar aturan 180° agar gerak manusia terlihat alami?',
    options: ['1/1000 detik', '1/50 detik', '1/5 detik', '1/400 detik'],
    correctIndex: 1,
    explanation:
      'Aturan rana 180° menetapkan shutter speed sebesar dua kali lipat frame rate (25 fps × 2 = 50, yaitu 1/50 detik) untuk menghasilkan motion blur yang natural bagi mata.',
  },
  {
    id: 'q9',
    topic: 'Peralatan Pendukung',
    question:
      'Mengapa juru kamera studio atau dokumenter memilih Tripod dengan Fluid Head daripada Ball Head foto untuk merekam video?',
    options: [
      'Karena Ball Head lebih mahal daripada Fluid Head',
      'Karena Fluid Head memiliki peredam cairan kental yang membuat gerakan Pan dan Tilt mulus tanpa tersentak',
      'Karena Fluid Head otomatis mengisi daya baterai kamera',
      'Karena Ball Head hanya bisa digunakan untuk kamera lubang jarum',
    ],
    correctIndex: 1,
    explanation:
      'Fluid head menjaga sumbu horizontal tetap datar dan memberi tahanan cairan halus saat kamera digeser (pan) atau dianggukkan (tilt).',
  },
  {
    id: 'q10',
    topic: 'Peralatan Pendukung',
    question:
      'Langkah keselamatan kerja (K3) paling penting sebelum menyalakan motor Gimbal 3-Axis adalah...',
    options: [
      'Menyalakan lampu LED dengan kecerahan maksimal',
      'Menyeimbangkan (balancing) beban kamera di ketiga sumbu dalam keadaan gimbal masih mati',
      'Melepaskan lensa dari kamera terlebih dahulu',
      'Mengatur ISO ke angka tertinggi 6400',
    ],
    correctIndex: 1,
    explanation:
      'Menyeimbangkan kamera sebelum menyalakan motor mencegah beban berlebih pada motor gimbal, menghindari getaran mikro, serta menghemat baterai.',
  },
];

export const NEWS_MISSIONS: NewsMission[] = [
  {
    id: 'm1',
    title: 'Misi 1: Wawancara di Pasar Tradisional yang Bising',
    scenario:
      'Kamu dan seorang reporter ditugaskan meliput kenaikan harga bahan pokok di pasar pagi yang ramai. Pencahayaan di bawah atap seng agak redup dan banyak suara pedagang serta kendaraan bermotor.',
    environmentTag: 'Lapangan Ramai · Cahaya Redup · 2 Kru',
    requiredChoices: {
      camera: 'eng-camcorder',
      audio: 'lavalier',
      lightingOrTransmission: 'led-oncam',
      support: 'monopod',
    },
    idealReasoning:
      'Camcorder ENG cepat merespons situasi lapangan, mikrofon lavalier nirkabel memisahkan suara narasumber dari bising pasar, lampu LED on-camera mengisi bayangan gelap di wajah, dan monopod menjaga kamera stabil sekaligus mudah berpindah di lorong sempit.',
    visualDescription:
      'Suasana lorong pasar pagi yang ramai dengan atap seng teduh; kru perlu merekam wawancara pedagang sambil menjaga ruang gerak sempit.',
  },
  {
    id: 'm2',
    title: 'Misi 2: Breaking News Solo di Lokasi Kejadian',
    scenario:
      'Terjadi pengalihan arus lalu lintas mendadak dan stasiun TV meminta laporan langsung (live report) berdurasi 2 menit dari satu orang Video Journalist (VJ) di lokasi terbuka berangin.',
    environmentTag: 'Live Report · Solo VJ · Berangin',
    requiredChoices: {
      camera: 'mirrorless-rig',
      audio: 'handheld-wind',
      lightingOrTransmission: 'liveu',
      support: 'tripod-fluid',
    },
    idealReasoning:
      'Mirrorless dengan autofokus deteksi wajah membantu VJ merekam dirinya sendiri secara akurat, mikrofon handheld berpelindung busa/angin tahan terpaan angin luar ruang, unit LiveU mengirim video langsung via seluler terikat, dan tripod fluid head memastikan frame laporan langsung stabil tanpa asisten.',
    visualDescription:
      'Persimpangan jalan terbuka berangin saat jurnalis video solo bersiap berdiri di depan kamera untuk laporan langsung.',
  },
  {
    id: 'm3',
    title: 'Misi 3: Siaran Berita Utama di Studio TV',
    scenario:
      'Program berita sore akan siaran langsung dengan dua penyiar di meja berita. Naskah selalu diperbarui oleh redaksi setiap beberapa menit dan terdapat tiga sudut kamera bersamaan.',
    environmentTag: 'Studio Multi-Kamera · Siaran Langsung',
    requiredChoices: {
      camera: 'studio-ccu',
      audio: 'lavalier',
      lightingOrTransmission: 'teleprompter',
      support: 'pedestal',
    },
    idealReasoning:
      'Kamera studio yang terhubung CCU menjaga kesamaan warna ketiga sudut kamera, mikrofon lavalier studio terpasang rapi pada jas penyiar, teleprompter menampilkan naskah terbarui di depan lensa, dan pedestal studio menghasilkan pergerakan naik-turun maupun geser lantai yang sangat mulus.',
    visualDescription:
      'Set studio berita dengan meja penyiar, tiga posisi kamera di lantai halus, dan ruang kontrol di balik kaca.',
  },
  {
    id: 'm4',
    title: 'Misi 4: Feature Dokumenter Berjalan (Walking Interview)',
    scenario:
      'Kamu membuat liputan feature tentang pengrajin batik. Narasumber akan menjelaskan proses membatik sambil berjalan menyusuri bengkel kerja menuju ruang jemur kain.',
    environmentTag: 'Dokumenter · Gerak Mengikuti Subjek',
    requiredChoices: {
      camera: 'mirrorless-rig',
      audio: 'lavalier',
      lightingOrTransmission: 'led-oncam',
      support: 'gimbal',
    },
    idealReasoning:
      'Bodi Mirrorless yang ringan sangat ideal dipasangi Gimbal 3-axis untuk walking shot mulus tanpa guncangan, lavalier nirkabel menjaga suara konstan meski kamera bergerak mendekat/menjauh, dan lampu LED kecil membantu mengisi bayangan saat berpindah dari dalam ke luar ruangan.',
    visualDescription:
      'Bengkel pengrajin batik yang memanjang dari area dalam ruang menuju halaman jemur terbuka.',
  },
];

export const MISSION_GEAR_POOL = {
  cameras: [
    { id: 'eng-camcorder', label: 'Camcorder ENG (XLR & Servo Zoom)' },
    { id: 'mirrorless-rig', label: 'Mirrorless Hibrida (Eye-AF & Ringan)' },
    { id: 'studio-ccu', label: 'Studio Camera + Box Lens & CCU' },
  ],
  audios: [
    { id: 'lavalier', label: 'Mikrofon Lavalier (Clip-On) Nirkabel' },
    { id: 'handheld-wind', label: 'Mikrofon Handheld + Pelindung Angin' },
    { id: 'internal-mic', label: 'Mikrofon Internal Bodi Kamera' },
  ],
  extras: [
    { id: 'led-oncam', label: 'Lampu LED Bi-Color Portabel' },
    { id: 'liveu', label: 'Transmisi LiveU (Bonded Cellular)' },
    { id: 'teleprompter', label: 'Teleprompter + Switcher Ruang Kontrol' },
  ],
  supports: [
    { id: 'tripod-fluid', label: 'Tripod + Fluid Head' },
    { id: 'monopod', label: 'Monopod Video Ringkas' },
    { id: 'gimbal', label: 'Gimbal 3-Axis Stabilizer' },
    { id: 'pedestal', label: 'Studio Pedestal Beroda' },
  ],
};

export const EXPOSURE_CHALLENGES: ExposureChallenge[] = [
  {
    id: 'ch1',
    title: 'Tantangan 1: Wawancara Potret Bokeh di Studio Terang',
    scene: 'studio-terang',
    targetBrief:
      'Hasilkan latar belakang kabur lembut (f/2.8 atau lebih lebar), jaga gambar tidak silau (EV antara -0.7 hingga +0.7), ISO bersih (<= 400), dan gunakan penyangga tetap.',
    check: ({ aperture, iso, shutterDenom, support }) => {
      const ev = calculateEvOffset('studio-terang', aperture, shutterDenom, iso);
      if (aperture > 2.8) {
        return {
          passed: false,
          feedback: 'Bukaan diafragma masih terlalu sempit. Buka Aperture ke f/2.8 atau f/1.8 agar latar belakang kabur lembut.',
        };
      }
      if (iso > 400) {
        return {
          passed: false,
          feedback: 'ISO terlalu tinggi untuk studio terang. Turunkan ISO ke 100–400 agar bebas bintik noise.',
        };
      }
      if (Math.abs(ev) > 0.8) {
        return {
          passed: false,
          feedback: `Eksposur masih ${ev > 0 ? 'terlalu terang' : 'terlalu gelap'} (EV ${ev.toFixed(1)}). Sesuaikan Shutter Speed atau ISO hingga mendekati 0.0 EV.`,
        };
      }
      if (support === 'handheld') {
        return {
          passed: false,
          feedback: 'Untuk wawancara studio yang tenang, ganti Handheld menjadi Tripod Fluid Head agar framing stabil.',
        };
      }
      return {
        passed: true,
        feedback: 'Tepat! Latar belakang kabur sinematik, eksposur seimbang, ISO bersih, dan kamera kokoh.',
      };
    },
  },
  {
    id: 'ch2',
    title: 'Tantangan 2: Liputan Berita Malam Hari',
    scene: 'liputan-malam',
    targetBrief:
      'Rekam suasana malam dengan terang cukup (EV antara -0.8 hingga +0.8), pertahankan shutter video alami (<= 1/60s), jangan pakai ISO 6400 agar noise tidak parah.',
    check: ({ aperture, iso, shutterDenom, support }) => {
      const ev = calculateEvOffset('liputan-malam', aperture, shutterDenom, iso);
      if (iso >= 6400) {
        return {
          passed: false,
          feedback: 'ISO 6400 menghasilkan noise terlalu kasar! Buka Aperture lebih lebar (misal f/1.8 atau f/2.8) lalu turunkan ISO ke 800–1600.',
        };
      }
      if (shutterDenom > 100) {
        return {
          passed: false,
          feedback: 'Shutter speed terlalu cepat untuk kondisi malam sehingga cahaya banyak terbuang. Gunakan 1/50s atau 1/25s.',
        };
      }
      if (Math.abs(ev) > 0.9) {
        return {
          passed: false,
          feedback: `Kecerahan gambar belum seimbang (EV ${ev.toFixed(1)}). Atur Aperture lebar dan ISO 800–1600.`,
        };
      }
      if (support === 'handheld') {
        return {
          passed: false,
          feedback: 'Pada shutter lambat di malam hari, gambar handheld mudah goyang. Gunakan Tripod atau Monopod.',
        };
      }
      return {
        passed: true,
        feedback: 'Berhasil! Kamu memaksimalkan bukaan lensa tanpa mengorbankan kualitas gambar oleh noise ekstrem.',
      };
    },
  },
  {
    id: 'ch3',
    title: 'Tantangan 3: Aksi Cepat Pertandingan Olahraga',
    scene: 'olahraga-cepat',
    targetBrief:
      'Bekukan gerakan cepat atlet dengan Shutter Speed minimal 1/500 detik, ruang tajam cukup luas (f/5.6 atau f/8), dan eksposur seimbang (EV -0.8 s.d. +0.8).',
    check: ({ aperture, iso, shutterDenom, support }) => {
      const ev = calculateEvOffset('olahraga-cepat', aperture, shutterDenom, iso);
      if (shutterDenom < 500) {
        return {
          passed: false,
          feedback: 'Gerakan atlet masih berbayang kabur! Naikkan Shutter Speed minimal ke 1/500s atau 1/1000s.',
        };
      }
      if (aperture < 5.6) {
        return {
          passed: false,
          feedback: 'Bukaan f/1.8–f/4 terlalu sempit ruang tajamnya untuk olahraga cepat; gunakan f/5.6 atau f/8 agar atlet tetap fokus.',
        };
      }
      if (Math.abs(ev) > 0.9) {
        return {
          passed: false,
          feedback: `Eksposur belum pas (EV ${ev.toFixed(1)}). Kompensasi shutter cepat dengan menaikkan ISO ke 400–1600.`,
        };
      }
      if (support === 'handheld') {
        return {
          passed: false,
          feedback: 'Gunakan Monopod atau Tripod Fluid Head untuk mengikuti arah gerak atlet secara stabil.',
        };
      }
      return {
        passed: true,
        feedback: 'Mantap! Gerakan atlet membeku tajam, ruang tajam aman, dan pergerakan kamera terkontrol.',
      };
    },
  },
  {
    id: 'ch4',
    title: 'Tantangan 4: Walking Shot Wawancara Bergerak',
    scene: 'wawancara-jalan',
    targetBrief:
      'Pilih penyangga paling mulus untuk berjalan (Gimbal), atur Shutter standar video 1/50s, dan jaga eksposur seimbang.',
    check: ({ aperture, iso, shutterDenom, support }) => {
      const ev = calculateEvOffset('wawancara-jalan', aperture, shutterDenom, iso);
      if (support !== 'gimbal') {
        return {
          passed: false,
          feedback: 'Tripod atau handheld tidak cocok untuk walking shot panjang! Pilih Gimbal 3-Axis agar gambar melayang mulus.',
        };
      }
      if (shutterDenom !== 50) {
        return {
          passed: false,
          feedback: 'Gunakan Shutter Speed standar video 25 fps yaitu 1/50 detik untuk motion blur alami.',
        };
      }
      if (Math.abs(ev) > 0.9) {
        return {
          passed: false,
          feedback: `Atur Aperture atau ISO hingga eksposur mendekati 0.0 EV (saat ini ${ev.toFixed(1)} EV).`,
        };
      }
      return {
        passed: true,
        feedback: 'Sempurna! Walking shot terlihat sinematik dengan gerak 1/50s alami dan stabilisasi gimbal.',
      };
    },
  },
];

export function calculateEvOffset(
  scene: ExposureChallenge['scene'],
  aperture: number,
  shutterDenom: number,
  iso: number
): number {
  const sceneBaseEv: Record<ExposureChallenge['scene'], number> = {
    'studio-terang': 9.5,
    'liputan-malam': 4.5,
    'olahraga-cepat': 11.0,
    'wawancara-jalan': 8.5,
  };
  const apStops = Math.log2((aperture * aperture) / (2.8 * 2.8));
  const shStops = Math.log2(shutterDenom / 50);
  const isoStops = Math.log2(iso / 100);
  const capturedLight = 9.0 - apStops - shStops + isoStops;
  return capturedLight - sceneBaseEv[scene];
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs1',
    title: 'Kasus 1: Dokumenter Komunitas dengan Kru Terbatas',
    contextLabel: 'DSLR vs Mirrorless · Produksi Lapangan',
    problemStatement:
      'Tim PSPT kelas XI diminta membuat dokumenter berdurasi 7 menit tentang pengrajin tenun di ruang kerja sempit tanpa asisten fokus (focus puller). Sekolah memiliki satu unit DSLR generasi lama dan satu Mirrorless hibrida terbaru. Kamera mana yang sebaiknya dipilih dan penyesuaian daya apa yang harus disiapkan?',
    guidingQuestions: [
      'Bandingkan sistem autofokus dan pratinjau eksposur keduanya saat bekerja di ruang sempit.',
      'Bagaimana mengantisipasi kelemahan baterai kamera pilihan tersebut selama syuting seharian?',
    ],
    scaffoldingHint:
      'Ingat perbedaan Live View DSLR lama dengan Phase-Detection AF & Eye-AF pada Mirrorless, serta fungsi EVF di tempat sempit/terik.',
    modelAnswer:
      'Pilih kamera Mirrorless karena bodinya ringkas untuk ruang sempit, memiliki EVF yang menampilkan pratinjau eksposur waktu nyata, serta autofokus PDAF/Eye-AF yang menjaga ketajaman tanpa asisten fokus. Karena konsumsi daya Mirrorless lebih boros, kru wajib menyiapkan minimal 3–4 baterai cadangan atau power bank USB-C PD dan mengatur jeda perekaman agar bodi tidak overheat.',
    keyChecklist: [
      'Memilih Mirrorless karena keunggulan AF dan ukuran ringkas',
      'Menyebutkan pratinjau EVF waktu nyata',
      'Mengantisipasi daya baterai cadangan / manajemen panas',
    ],
  },
  {
    id: 'cs2',
    title: 'Kasus 2: Mengatasi Video Bergoyang Saat Walking Shot',
    contextLabel: 'Peralatan Pendukung · Stabilisasi',
    problemStatement:
      'Saat uji coba mengambil gambar host program wisata yang berjalan menyusuri koridor museum dengan kamera DSLR dipegang tangan kosong (handheld), hasil rekaman bergetar parah sehingga membuat penonton pusing. Alat dan teknik apa yang harus diterapkan pada pengambilan ulang?',
    guidingQuestions: [
      'Alat pendukung apa yang paling sesuai untuk gerak mengikuti subjek sambil berjalan?',
      'Teknik fisik tubuh dan pengaturan lensa apa yang membantu memperhalus rekaman?',
    ],
    scaffoldingHint:
      'Pertimbangkan penggunaan stabilizer 3-sumbu, panjang fokal lensa sudut lebar (misal 16–24mm), dan teknik melangkah juru kamera.',
    modelAnswer:
      'Pasang kamera pada Gimbal 3-Axis yang sudah diseimbangkan (balanced) sebelum dinyalakan, atau gunakan Shoulder Rig jika ingin nuansa dokumenter terkendali. Gunakan lensa sudut lebar (16–24mm) karena getaran mikro jauh lebih tersamarkan dibanding lensa telefoto. Selain itu, juru kamera menerapkan "ninja walk" dengan lutut sedikit ditekuk agar ayunan langkah tidak merambat ke kamera.',
    keyChecklist: [
      'Merekomendasikan Gimbal 3-Axis (termasuk kalibrasi balance)',
      'Menyarankan lensa sudut lebar untuk meredam getaran visual',
      'Menyebutkan teknik langkah halus (ninja walk)',
    ],
  },
  {
    id: 'cs3',
    title: 'Kasus 3: Daftar Periksa Cepat Peliputan Breaking News Banjir',
    contextLabel: 'ENG News Gathering · Keselamatan Alat',
    problemStatement:
      'Tim liputan sekolah harus berangkat dalam 10 menit meliput genangan banjir dan wawancara warga di area gerimis berangin. Susun daftar paket alat minimum (kamera, audio, proteksi, transmisi) agar liputan berhasil sekaligus menjaga K3 alat.',
    guidingQuestions: [
      'Bagaimana melindungi suara wawancara dari derau hujan dan angin?',
      'Apa langkah proteksi K3 untuk melindungi kamera dan baterai dari kelembapan?',
    ],
    scaffoldingHint:
      'Pikirkan Camcorder ENG/kamera tahan cuaca, rain cover, mikrofon handheld atau shotgun ber-deadcat, serta kartu cadangan.',
    modelAnswer:
      'Siapkan Camcorder ENG atau kamera yang dibungkus rain cover kedap air; gunakan mikrofon handheld reporter dengan busa pelindung atau mikrofon shotgun ber-deadcat agar suara tidak pecah oleh angin; bawa lampu LED tahan cipratan, tripod kokoh agar aman di permukaan basah, kartu memori cadangan dalam kantong kedap air, serta unit transmisi seluler/power cadangan. Utamakan keselamatan kru dari arus air dan kabel listrik terbuka.',
    keyChecklist: [
      'Perlindungan kamera (rain cover) & keselamatan lokasi basah',
      'Pilihan mikrofon berpelindung angin (deadcat/windscreen)',
      'Cadangan media rekam dan daya baterai kering',
    ],
  },
  {
    id: 'cs4',
    title: 'Kasus 4: Masalah Efek "Jello" Saat Melakukan Panning Cepat',
    contextLabel: 'Sensor Kamera & Teknik Pan',
    problemStatement:
      'Ketika merekam kereta api yang melintas cepat dengan menggeser kamera Mirrorless ke samping secara mendadak, tiang listrik di latar belakang tampak miring bengkok. Mengapa fenomena ini terjadi dan bagaimana cara mengatasinya?',
    guidingQuestions: [
      'Apa nama fenomena pembacaan sensor CMOS baris demi baris tersebut?',
      'Peralatan pendukung apa yang membantu membuat gerakan pan menjadi mulus dan terukur?',
    ],
    scaffoldingHint:
      'Tinjau kembali konsep Rolling Shutter pada modul DSLR vs Mirrorless serta fungsi hambatan (drag) pada Fluid Head.',
    modelAnswer:
      'Fenomena tersebut disebut Rolling Shutter (efek jello), terjadi karena sensor CMOS membaca baris piksel dari atas ke bawah secara berurutan sehingga objek atau kamera yang bergerak sangat cepat tergeser sebelum seluruh frame selesai terbaca. Cara mengatasinya: gunakan Tripod Fluid Head dengan hambatan geser yang halus, lakukan panning dengan kecepatan terukur, atau hindari gerakan mendadak saat merekam latar yang memiliki banyak garis vertikal.',
    keyChecklist: [
      'Mengidentifikasi penyebab yaitu Rolling Shutter pada sensor CMOS',
      'Menghindari gerakan pan terlalu mendadak/cepat',
      'Menggunakan Tripod Fluid Head untuk kendali kecepatan pan',
    ],
  },
  {
    id: 'cs5',
    title: 'Kasus 5: Koordinasi Kru Studio Saat Kaca Teleprompter Bermasalah',
    contextLabel: 'Produksi Berita Studio · Peran Kru',
    problemStatement:
      'Lima menit sebelum siaran berita sekolah dimulai, teks pada teleprompter di Kamera 1 tampak terbalik dan dua kamera memiliki warna kulit penyiar yang berbeda (Kamera 1 kekuningan, Kamera 2 kebiruan). Siapa kru yang harus bertindak dan langkah apa yang dilakukan?',
    guidingQuestions: [
      'Siapa yang mengoreksi pengaturan pantulan teks teleprompter?',
      'Bagaimana cara menyamakan warna kedua kamera studio sebelum siaran dimulai?',
    ],
    scaffoldingHint:
      'Hubungkan peran Operator Teleprompter, Teknisi CCU (Camera Control Unit), dan Pengarah Acara (Program Director).',
    modelAnswer:
      'Operator Teleprompter segera mengaktifkan fitur mirror/flip pada perangkat lunak teleprompter karena kaca pantul membalik tampilan layar. Bersamaan dengan itu, teknisi CCU di ruang kontrol melakukan kalibrasi White Balance dan penyamaan warna (color matching) pada Kamera 1 dan Kamera 2 menggunakan kartu referensi putih di meja penyiar, di bawah koordinasi Pengarah Acara melalui interkom.',
    keyChecklist: [
      'Operator teleprompter mengaktifkan mode flip/mirror teks',
      'Teknisi CCU menyamakan White Balance antar-kamera',
      'Koordinasi cepat melalui interkom bersama Pengarah Acara',
    ],
  },
];

export const RUBRIC_DOMAINS: RubricDomain[] = [
  {
    id: 'pengetahuan',
    title: '1. Pengetahuan & Pemahaman Konsep Tata Kamera',
    weightPercent: 30,
    criteria: [
      {
        id: 'p1',
        aspect: 'Evolusi Sejarah & Klasifikasi Kamera',
        levels: {
          4: 'Menjelaskan evolusi Camera Obscura hingga kamera siaran 4K/PTZ secara runtut dan tepat membedakan fungsi Camcorder ENG, Studio Camera, Cinema, dan Hibrida.',
          3: 'Menjelaskan garis waktu sejarah kamera dengan benar dan membedakan jenis kamera produksi lapangan maupun studio.',
          2: 'Mengenal beberapa era sejarah kamera dan jenis kamera populer, namun masih tertukar pada fungsi spesifiknya.',
          1: 'Memerlukan bimbingan terarah untuk mengenali prinsip dasar kamera dan perbedaan jenis kamera siaran.',
        },
      },
      {
        id: 'p2',
        aspect: 'Mekanisme DSLR vs Mirrorless & Segitiga Eksposur',
        levels: {
          4: 'Menganalisis mekanisme cermin OVF vs EVF, autofokus sensor, rolling shutter, serta keterkaitan Aperture, Shutter Speed, dan ISO secara akurat.',
          3: 'Memahami perbedaan utama DSLR dan Mirrorless serta dampak perubahan Aperture, Shutter Speed, dan ISO pada gambar.',
          2: 'Dapat menyebutkan definisi komponen eksposur dan kamera, namun belum konsisten menjelaskan dampaknya terhadap visual.',
          1: 'Memerlukan pendampingan visual/audio untuk memahami cara kerja eksposur dan perbedaan sistem bidik kamera.',
        },
      },
    ],
  },
  {
    id: 'keterampilan',
    title: '2. Keterampilan & Simulasi Praktik Tata Kamera',
    weightPercent: 45,
    criteria: [
      {
        id: 'k1',
        aspect: 'Pemilihan Alat Produksi Berita & Penyangga Kamera',
        levels: {
          4: 'Memilih kombinasi kamera, mikrofon (shotgun/lavalier/handheld), lampu, transmisi, serta penyangga (tripod fluid head/gimbal/pedestal) yang paling tepat untuk setiap skenario produksi.',
          3: 'Memilih sebagian besar perangkat kamera, audio, dan penyangga sesuai kebutuhan situasi peliputan maupun studio.',
          2: 'Memilih alat kamera dasar dengan benar, tetapi pemilihan mikrofon atau penstabil gerak kurang optimal terhadap kondisi lokasi.',
          1: 'Membutuhkan daftar periksa visual terbimbing untuk mencocokkan peralatan dengan kebutuhan produksi.',
        },
      },
      {
        id: 'k2',
        aspect: 'Kalibrasi Eksposur, Fokus & Kestabilan Gerak (Simulasi)',
        levels: {
          4: 'Menyelesaikan simulasi eksposur dan kestabilan shot dengan EV seimbang, noise minimal, motion blur alami (aturan 180°), serta deskripsi alasan teknis yang jelas.',
          3: 'Mengatur eksposur dan memilih penyangga dengan hasil visual layak siar dan sedikit koreksi.',
          2: 'Mampu mengubah parameter eksposur, namun gambar simulasi masih cenderung terlalu gelap/terang atau kurang stabil.',
          1: 'Membutuhkan panduan langkah demi langkah dalam menyeimbangkan eksposur dan menentukan penyangga kamera.',
        },
      },
    ],
  },
  {
    id: 'sikap',
    title: '3. Sikap Kerja, Keselamatan Kerja (K3) & Kolaborasi Inklusif',
    weightPercent: 25,
    criteria: [
      {
        id: 's1',
        aspect: 'Prosedur Keselamatan Kerja (K3) Alat & Lokasi',
        levels: {
          4: 'Konsisten menerapkan K3: mengunci quick-release tripod, menyeimbangkan gimbal sebelum dinyalakan, menjaga kabel/baterai dari air, dan merapikan alat usai praktik.',
          3: 'Menerapkan prosedur keselamatan alat dan lokasi dengan baik selama simulasi maupun diskusi kasus.',
          2: 'Mengingat sebagian aturan keselamatan alat, namun terkadang perlu diingatkan terkait penguncian atau manajemen kabel.',
          1: 'Memerlukan pengawasan dan pengingat aktif untuk menerapkan prosedur keselamatan kerja alat produksi.',
        },
      },
      {
        id: 's2',
        aspect: 'Kolaborasi Tim Produksi & Komunikasi Inklusif',
        levels: {
          4: 'Aktif berkoordinasi dalam pembagian peran kru (kamera, audio, pengarah) serta memberi komunikasi yang jelas, ramah, dan suportif bagi rekan berkebutuhan beragam.',
          3: 'Bekerja sama dengan baik dalam kelompok produksi dan menghargai kontribusi seluruh anggota tim.',
          2: 'Berpartisipasi dalam tugas kelompok namun komunikasi koordinasi antarperan kru masih pasif.',
          1: 'Memerlukan fasilitasi guru atau teman sebaya untuk terlibat aktif dalam koordinasi peran tim.',
        },
      },
    ],
  },
];

export const UDL_ACCOMMODATIONS = [
  {
    profile: 'Murid dengan Hambatan Penglihatan (Tunanetra / Low Vision)',
    adaptations: [
      'Mengaktifkan Mode Kontras Tinggi, pembesaran huruf hingga 150%, serta tombol "Baca Keras" dan Deskripsi Visual Lengkap di seluruh modul dan soal.',
      'Penilaian praktik dilakukan melalui penjelasan verbal langkah penyusunan alat, identifikasi perabaan tombol fisik kamera, dan audio feedback simulasi.',
    ],
  },
  {
    profile: 'Murid dengan Hambatan Pendengaran (Tunarungu / Hard of Hearing)',
    adaptations: [
      'Seluruh narasi suara selalu dilengkapi kotak Transkrip Teks Sinkron dan indikator visual jelas (tidak hanya bergantung pada bunyi klik atau isyarat audio).',
      'Koordinasi kru praktik menggunakan isyarat tangan baku studio (cue hand signals), kartu instruksi visual, atau teks teleprompter.',
    ],
  },
  {
    profile: 'Murid dengan Disleksia atau Hambatan Pemrosesan Kognitif',
    adaptations: [
      'Mengaktifkan Font Ramah Disleksia (jarak huruf dan spasi baris lebih lega) serta mematikan pengatur waktu (Timer Opsional) pada Kuis Cepat.',
      'Memanfaatkan fitur "Petunjuk / Scaffolding" bertahap pada studi kasus dan dapat menyampaikan jawaban analisis lewat rekaman suara atau poin ringkas.',
    ],
  },
  {
    profile: 'Murid dengan Hambatan Motorik Halus',
    adaptations: [
      'Seluruh antarmuka dapat dioperasikan penuh menggunakan tombol keyboard (Tab, Enter, Panah) tanpa wajib menggeser tetikus secara presisi.',
      'Dalam praktik studio, murid dapat berperan sebagai Pengarah Acara, Operator CCU/Teleprompter, atau bekerja berpasangan dengan asisten kamera.',
    ],
  },
];
