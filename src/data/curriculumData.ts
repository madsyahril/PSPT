import {
  CameraTypeItem,
  CrewRoleItem,
  DslrMirrorlessSpec,
  HistoryEra,
  NewsGearItem,
  SupportGearItem,
} from '../types/learning';

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_broadcast_studio_1797486909862.jpg',
  alt: 'Studio produksi siaran televisi modern dengan kamera studio di atas pedestal dan teleprompter',
  visualDescription:
    'Foto suasana lantai studio televisi modern. Di bagian tengah berdiri sebuah kamera siaran televisi berukuran besar dengan lensa kotak (box lens) dan kaca teleprompter di bagian depan yang memantulkan teks naskah. Kamera terpasang di atas pedestal beroda tiga yang dapat dinaik-turunkan secara halus. Di latar belakang tampak meja pembawa berita dengan layar dinding LED biru hangat, serta deretan lampu studio LED gantung di langit-langit grid untuk pencahayaan merata.',
};

export const HISTORY_MEDIA = {
  src: '/src/assets/images/modul_camera_obscura_1797486909166.jpg',
  alt: 'Perbandingan ilustrasi teknis Camera Obscura kayu klasik dan kamera siaran digital 4K modern',
  visualDescription:
    'Ilustrasi teknis perbandingan dua era kamera di atas latar abu-abu netral. Di sisi kiri terdapat kotak kayu Camera Obscura antik di atas tripod kayu; seberkas cahaya masuk melalui lubang jarum kecil di sisi depan dan memproyeksikan gambar pemandangan terbalik pada dinding belakang kotak. Di sisi kanan terdapat kamera sinema siaran digital 4K modern berwarna hitam dengan lensa besar, layar monitor lipat, jendela bidik elektronik, dan baterai V-Mount di atas tripod kepala fluida.',
};

export const ENG_MEDIA = {
  src: '/src/assets/images/modul_eng_news_kit_1797486909348.jpg',
  alt: 'Perlengkapan peliputan berita ENG tersusun rapi di atas meja produksi',
  visualDescription:
    'Foto tampak atas (flat-lay) perlengkapan Electronic News Gathering (ENG) di atas permukaan abu-abu gelap. Di tengah terdapat camcorder bahu profesional lengkap dengan jendela bidik mata. Di sisi kiri tersusun tiga gulungan kabel koaksial SDI dan XLR audio. Di kanan atas terdapat panel lampu LED portabel dengan baterai. Di kanan bawah terdapat mikrofon shotgun lengkap dengan bulu peredam angin (windshield/deadcat). Di bagian bawah tengah terdapat sepasang pemancar dan penerima mikrofon nirkabel lavalier beserta kartu memori CFexpress dan SD.',
};

export const DSLR_MIRRORLESS_MEDIA = {
  src: '/src/assets/images/modul_dslr_mirrorless_1797486910890.jpg',
  alt: 'Perbandingan fisik kamera DSLR dan kamera Mirrorless berdampingan',
  visualDescription:
    'Foto studio memperlihatkan dua bodi kamera berdampingan di atas meja batu netral. Di sebelah kiri adalah kamera DSLR dengan ukuran bodi lebih tebal, punuk prisma pentaprisma yang menonjol di bagian atas, serta lensa zoom berukuran besar. Di sebelah kanan adalah kamera Mirrorless dengan bodi lebih tipis dan ringkas, jarak lensa ke sensor lebih pendek, serta dipasangi lensa sinema manual dengan gerigi fokus.',
};

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'obscura',
    eraLabel: 'Era 01',
    yearRange: 'Abad ke-11 – 16',
    title: 'Camera Obscura (Ibnu al-Haytham & Renaisans)',
    pioneer: 'Ibnu al-Haytham (Alhazen) & Seniman Renaisans',
    principle:
      'Ruang atau kotak gelap dengan lubang kecil di satu sisi. Cahaya merambat lurus menembus lubang dan memproyeksikan bayangan nyata secara terbalik (atas-bawah dan kiri-kanan) di bidang seberang.',
    strengths: [
      'Membuktikan hukum optik bahwa cahaya merambat lurus dan mata manusia menangkap pantulan cahaya.',
      'Menjadi alat bantu presisi pelukis Renaisans untuk menggambar perspektif ruang.',
    ],
    limitations: [
      'Belum memiliki media perekam permanen; gambar hanya berupa proyeksi sesaat.',
      'Proyeksi sangat redup sehingga membutuhkan cahaya luar yang sangat terang.',
    ],
    tvImpact:
      'Menjadi fondasi seluruh prinsip optik lensa, ruang gelap bodi kamera, dan pembingkaian (framing) hingga kamera televisi modern.',
    visualDescription:
      'Diagram kotak gelap dengan berkas cahaya menyilang melalui lubang kecil di depan menuju layar belakang menghasilkan bayangan terbalik.',
  },
  {
    id: 'pinhole',
    eraLabel: 'Era 02',
    yearRange: 'Abad ke-17 – Awal 19',
    title: 'Kamera Pinhole (Lubang Jarum Portabel)',
    pioneer: 'Pengembang Optik Klasik & Fotografer Awal',
    principle:
      'Penyempurnaan Camera Obscura menjadi kotak portabel kecil berlubang seukuran jarum tanpa lensa kaca, dengan jarak fokus tak terbatas (deep depth of field).',
    strengths: [
      'Seluruh bidang dari dekat hingga jauh tampak fokus merata tanpa distorsi lensa.',
      'Konstruksi sangat sederhana dan dapat dibuat menggunakan bahan kedap cahaya.',
    ],
    limitations: [
      'Waktu pajanan (exposure time) sangat lama karena lubang jarum sangat sempit.',
      'Ketajaman gambar kalah oleh difraksi cahaya dibandingkan lensa kaca.',
    ],
    tvImpact:
      'Mengajarkan hubungan langsung antara ukuran bukaan (aperture) dan ruang tajam (depth of field) kepada juru kamera.',
    visualDescription:
      'Kotak portabel dengan bukaan mikro di pelat logam tipis yang menghasilkan gambar tajam merata tetapi membutuhkan paparan cahaya lama.',
  },
  {
    id: 'film',
    eraLabel: 'Era 03',
    yearRange: '1839 – 1920-an',
    title: 'Daguerreotype & Film Seluloid (Gambar Bergerak)',
    pioneer: 'Louis Daguerre, George Eastman, & Lumière Bersaudara',
    principle:
      'Cahaya yang masuk melalui lensa mengenai pelat tembaga berlapis perak (Daguerreotype) lalu berevolusi menjadi pita film seluloid fleksibel peka cahaya yang diputar berurutan (16–24 frame per detik).',
    strengths: [
      'Gambar dapat direkam permanen, dicetak ulang, dan diproyeksikan menjadi film bergerak.',
      'Menghasilkan rentang nada warna dan grain organik yang menjadi standar estetika sinema.',
    ],
    limitations: [
      'Memerlukan proses cuci cetak kimia di kamar gelap dan tidak dapat dipantau langsung (live).',
      'Kaset gulungan film memiliki durasi terbatas dan sensitif terhadap panas atau cahaya bocor.',
    ],
    tvImpact:
      'Melahirkan standar kecepatan rana 24 fps, teknik penyuntingan sekuensial, serta format film 16mm/35mm untuk berita TV awal.',
    visualDescription:
      'Kamera boks mekanis dengan gulungan pita film seluloid yang ditarik oleh mekanisme roda gigi melewati gerbang rana.',
  },
  {
    id: 'tube',
    eraLabel: 'Era 04',
    yearRange: '1930-an – 1970-an',
    title: 'Kamera Video Tabung (Iconoscope & Plumbicon)',
    pioneer: 'Vladimir Zworykin & Insinyur Penyiaran Televisi',
    principle:
      'Tabung vakum elektronik (cathode-ray pickup tube) mengubah proyeksi optik cahaya menjadi sinyal listrik analog melalui pemindaian berkas elektron baris demi baris.',
    strengths: [
      'Memungkinkan siaran televisi langsung (live broadcast) tanpa harus mencuci film.',
      'Menjadi tulang punggung studio berita dan program hiburan televisi generasi pertama.',
    ],
    limitations: [
      'Ukuran kamera sangat berat dan besar, membutuhkan pedestal hidrolik dan banyak kabel.',
      'Tabung rentan mengalami efek bayangan tertinggal (image burn-in) jika menyorot lampu terlalu terang.',
    ],
    tvImpact:
      'Menetapkan sistem kontrol studio terpusat (CCU), standar pemindaian garis TV (PAL/NTSC), dan alur kerja multi-kamera langsung.',
    visualDescription:
      'Kamera studio besar berbadan kotak panjang dengan tiga lensa putar (turret) dan tabung pemindai elektronik di bagian dalam.',
  },
  {
    id: 'camcorder',
    eraLabel: 'Era 05',
    yearRange: '1980-an – 2000-an',
    title: 'Camcorder Analog ke Digital (Betacam, MiniDV, XDCAM)',
    pioneer: 'Industri Penyiaran Portabel (ENG Revolution)',
    principle:
      'Menggabungkan unit kamera (camera head) dan perekam pita/cakram (recorder) dalam satu bodi ergonomis yang dapat dipanggul di bahu, beralih ke sensor CCD digital.',
    strengths: [
      'Juru kamera dapat meliput berita lapangan dengan mobilitas tinggi dan kru minimal.',
      'Kualitas sinyal digital konsisten saat disalin dan dilengkapi input audio XLR profesional.',
    ],
    limitations: [
      'Rekaman pita kaset membutuhkan waktu transfer real-time (capture) sebelum disunting.',
      'Sensor CCD awal memiliki keterbatasan di kondisi sangat gelap (low-light noise).',
    ],
    tvImpact:
      'Melahirkan era Electronic News Gathering (ENG) cepat di mana berita lapangan bisa langsung dikirim ke stasiun TV melalui satelit atau microwave.',
    visualDescription:
      'Camcorder bahu dengan dudukan bantalan empuk, pegangan atas, mikrofon shotgun terpasang, dan layar LCD lipat di samping bodi.',
  },
  {
    id: 'modern',
    eraLabel: 'Era 06',
    yearRange: '2010-an – Sekarang',
    title: 'Sensor CMOS 4K/8K, Sinema Digital & Kamera PTZ/Remote',
    pioneer: 'Ekosistem Penyiaran IP, Sinema Digital, & Otomasi Studio',
    principle:
      'Sensor CMOS berkecepatan tinggi membaca jutaan piksel secara paralel dalam resolusi 4K hingga 8K, terhubung lewat SDI 12G, serat optik, atau protokol IP/NDI serta kendali jarak jauh PTZ.',
    strengths: [
      'Rentang dinamis (dynamic range) sangat luas dan performa tajam di pencahayaan minim.',
      'Mendukung perekaman kartu solid-state cepat, autofokus pelacakan mata, dan siaran langsung nirkabel (bonded cellular).',
    ],
    limitations: [
      'Ukuran file video beresolusi tinggi menuntut manajemen penyimpanan dan alur kerja data yang disiplin.',
      'Memerlukan pemahaman kalibrasi warna (Log/Rec.709) serta keamanan jaringan pada sistem kamera IP.',
    ],
    tvImpact:
      'Menghadirkan gambar siaran sejernih sinema dengan studio ringkas, produksi jarak jauh (REMI), dan keterlibatan kru yang fleksibel.',
    visualDescription:
      'Kamera siaran 4K modern bersensor CMOS besar terhubung serat optik bersama unit kamera PTZ bermotor yang dikendalikan dari ruang kontrol.',
  },
];

export const CAMERA_TYPES: CameraTypeItem[] = [
  {
    id: 'eng-camcorder',
    name: 'Camcorder ENG / EFP',
    category: 'lapangan',
    categoryLabel: 'Produksi Lapangan',
    sensorAndLens: 'Sensor 2/3" atau 1", lensa zoom parfocal terintegrasi (servo zoom)',
    idealUse: 'Liputan berita lapangan (ENG), dokumenter cepat, liputan olahraga dan acara luar ruang (EFP).',
    advantages: [
      'Bodi ergonomis seimbang di bahu atau genggaman tangan dengan tombol kontrol fisik lengkap.',
      'Memiliki port audio XLR ganda, ND filter internal, dan baterai tahan lama.',
    ],
    tradeoffs: [
      'Ruang tajam cenderung luas sehingga kurang cocok jika menginginkan latar belakang sangat kabur (bokeh ekstrem).',
    ],
    visualDescription: 'Camcorder profesional dengan pegangan atas, tombol kontrol ND filter dan audio fisik di sisi kiri bodi, serta lensa zoom panjang.',
  },
  {
    id: 'studio-camera',
    name: 'Studio Camera (Box Lens + CCU)',
    category: 'studio',
    categoryLabel: 'Produksi Studio',
    sensorAndLens: 'Sensor broadcast 2/3" atau S35, lensa kotak zoom rasio ekstrem (hingga 100x)',
    idealUse: 'Program berita langsung (news anchor), gelar wicara (talkshow), kuis, dan konser multi-kamera.',
    advantages: [
      'Dapat dikontrol warnanya secara seragam dari ruang kontrol lewat CCU (Camera Control Unit).',
      'Dilengkapi lampu tally merah/hijau, interkom kru, dan dudukan teleprompter kokoh.',
    ],
    tradeoffs: [
      'Tidak dirancang untuk dibawa bergerak bebas karena bergantung pada kabel serat optik SMPTE dan pedestal berat.',
    ],
    visualDescription: 'Kamera besar di atas pedestal roda tiga dengan kaca teleprompter di depan dan monitor kecil pengarah di samping.',
  },
  {
    id: 'cinema-camera',
    name: 'Cinema Camera',
    category: 'sinema',
    categoryLabel: 'Sinema & Fiksi',
    sensorAndLens: 'Sensor Super 35 / Full Frame / Large Format, mount lensa lepas-tukar (PL / EF / E)',
    idealUse: 'Produksi film pendek, sinetron, iklan televisi kelas atas, dan dokumenter sinematik.',
    advantages: [
      'Dynamic range 14–16 stop dengan profil warna Log/RAW untuk grading warna mendalam.',
      'Desain modular yang mudah dipasangi rig, matte box, follow focus, dan monitor eksternal.',
    ],
    tradeoffs: [
      'Bobot lebih berat saat sudah dirakit lengkap dan membutuhkan waktu persiapan (rigging) sebelum merekam.',
    ],
    visualDescription: 'Bodi kamera berbentuk kotak modular dengan lensa prime sinema bertanda angka fokus presisi dan baterai V-Mount di belakang.',
  },
  {
    id: 'dslr-mirrorless',
    name: 'DSLR & Mirrorless Hybrid',
    category: 'hibrida',
    categoryLabel: 'Hibrida Ringkas',
    sensorAndLens: 'Sensor APS-C / Full Frame / MFT, lensa foto & video lepas-tukar beragam',
    idealUse: 'Konten feature TV, vlog jurnalistik, liputan acara ringan, wawancara kreatif, dan produksi sekolah.',
    advantages: [
      'Ringkas, ringan, mudah masuk ke ruang sempit atau dipasang pada gimbal 3-axis.',
      'Mirrorless modern memiliki autofokus deteksi mata dan wajah yang sangat cepat serta akurat.',
    ],
    tradeoffs: [
      'Kapasitas baterai lebih kecil dan konektor audio/video sering berukuran mini (3.5mm / micro-HDMI) sehingga perlu adaptor atau cage.',
    ],
    visualDescription: 'Kamera ringkas bergaya fotografi dengan layar sentuh lipat ke samping dan dudukan hot-shoe untuk mikrofon ringkas.',
  },
  {
    id: 'action-cam',
    name: 'Action Camera',
    category: 'lapangan',
    categoryLabel: 'Produksi Lapangan',
    sensorAndLens: 'Sensor ringkas ultra-wide dengan lensa sudut lebar tetap & stabilisasi elektronik',
    idealUse: 'Sudut pandang ekstrem (POV), adegan olahraga, pemasangan di kendaraan, atau area basah dan sempit.',
    advantages: [
      'Tahan air, tahan benturan, sangat ringan, dan mudah ditempel pada helm atau dasbor.',
    ],
    tradeoffs: [
      'Kontrol eksposur manual terbatas dan gambar bisa tampak berbintik (noise) saat cahaya redup.',
    ],
    visualDescription: 'Kamera kubus sangat kecil seukuran telapak tangan dengan lensa cembung sudut lebar di bagian depan.',
  },
  {
    id: 'ptz-drone',
    name: 'Kamera PTZ & Drone Udara',
    category: 'studio',
    categoryLabel: 'Studio & Udara',
    sensorAndLens: 'Kamera bermotor Pan-Tilt-Zoom jarak jauh (PTZ) atau gimbal terbang berstabilisasi',
    idealUse: 'PTZ untuk studio otomatis, ruang sidang, dan sudut kamera tersembunyi; Drone untuk establishing shot udara.',
    advantages: [
      'PTZ dapat digerakkan oleh satu operator dari ruang kontrol menggunakan joystick IP/SDI.',
      'Drone memberikan perspektif udara luas yang sebelumnya hanya bisa dicapai menggunakan helikopter.',
    ],
    tradeoffs: [
      'Drone tunduk pada regulasi ruang udara, cuaca angin, dan daya tahan baterai terbang singkat (~25–35 menit).',
    ],
    visualDescription: 'Kamera kubah bermotor yang dapat berputar otomatis di dinding studio, berdampingan dengan quadcopter kamera udara.',
  },
];

export const NEWS_GEAR_ITEMS: NewsGearItem[] = [
  {
    id: 'cam-eng',
    name: 'Kamera Berita ENG / Mirrorless Rigged',
    group: 'kamera',
    groupLabel: 'Kamera',
    role: 'Menangkap gambar tajam dengan respon cepat saat peristiwa berlangsung.',
    whenUsed: 'Seluruh situasi peliputan lapangan maupun laporan langsung.',
    keyTip: 'Pastikan White Balance dikalibrasi manual setiap berpindah dari luar ruangan ke dalam ruangan.',
  },
  {
    id: 'mic-shotgun',
    name: 'Mikrofon Shotgun + Deadcat',
    group: 'audio',
    groupLabel: 'Audio',
    role: 'Menangkap suara terarah dari depan kamera sambil meredam kebisingan sisi samping dan angin.',
    whenUsed: 'Liputan keramaian, wawancara cepat tanpa waktu memasang klip, dan penangkapan suara ambient.',
    keyTip: 'Pasang bulu peredam angin (windshield/deadcat) saat meliput di luar ruangan.',
  },
  {
    id: 'mic-lavalier',
    name: 'Mikrofon Lavalier (Clip-On) Nirkabel',
    group: 'audio',
    groupLabel: 'Audio',
    role: 'Merekam suara narasumber dengan sangat jernih dan konsisten pada jarak dekat.',
    whenUsed: 'Wawancara terencana, presenter berdiri di lapangan, atau narasumber di area bising.',
    keyTip: 'Jepit 15–20 cm di bawah dagu pada kerah pakaian, jauhkan dari gesekan kain atau kalung.',
  },
  {
    id: 'mic-handheld',
    name: 'Mikrofon Handheld (Genggam Reporter)',
    group: 'audio',
    groupLabel: 'Audio',
    role: 'Digenggam reporter dan diarahkan bergantian antara reporter dan narasumber.',
    whenUsed: 'Doorstop interview (wawancara mendadak tokoh publik) dan laporan langsung reporter.',
    keyTip: 'Pegang setinggi dada narasumber dengan jarak sekitar satu kepalan tangan dari mulut.',
  },
  {
    id: 'audio-mixer',
    name: 'Audio Mixer / Field Recorder',
    group: 'audio',
    groupLabel: 'Audio',
    role: 'Mengatur level penguatan suara (gain), menggabung multi-mikrofon, dan menyediakan cadangan rekaman.',
    whenUsed: 'Liputan dengan lebih dari satu narasumber atau kondisi audio menantang.',
    keyTip: 'Jaga puncak level audio (peak) di rentang -12 dB hingga -6 dB agar suara tidak pecah (clipping).',
  },
  {
    id: 'led-oncam',
    name: 'Lampu On-Camera / Panel LED Bi-Color',
    group: 'cahaya',
    groupLabel: 'Pencahayaan',
    role: 'Mengisi bayangan gelap pada wajah narasumber saat wawancara malam atau membelakangi cahaya.',
    whenUsed: 'Liputan malam hari, koridor gelap, atau kondisi backlight kuat.',
    keyTip: 'Cocokkan suhu warna (Kelvin) lampu LED dengan cahaya ruangan agar warna kulit tetap alami.',
  },
  {
    id: 'teleprompter',
    name: 'Teleprompter Studio',
    group: 'studio',
    groupLabel: 'Studio Siaran',
    role: 'Memantulkan teks naskah berita pada kaca semi-transparan di depan lensa agar penyiar tetap menatap kamera.',
    whenUsed: 'Siaran berita studio bersama news anchor atau pembacaan pengumuman resmi.',
    keyTip: 'Operator mengatur kecepatan gulir teks mengikuti irama napas dan intonasi penyiar.',
  },
  {
    id: 'switcher-ccu',
    name: 'Video Switcher & CCU (Control Room)',
    group: 'studio',
    groupLabel: 'Studio Siaran',
    role: 'Memilih kamera mana yang tayang (Program/PGM) serta menyamakan warna dan kecerahan antar-kamera.',
    whenUsed: 'Program multi-kamera di ruang kontrol produksi (Master Control / MCR).',
    keyTip: 'Selalu cek lampu tally merah pada kamera sebelum memindahkan posisi atau mengubah framing.',
  },
  {
    id: 'media-tx',
    name: 'Kartu SD/CFexpress, Kabel SDI/HDMI & LiveU',
    group: 'transmisi',
    groupLabel: 'Rekam & Transmisi',
    role: 'Menyimpan file video berkecepatan tinggi, menyalurkan sinyal stabil (SDI terkunci), atau mengirim siaran langsung via seluler.',
    whenUsed: 'Setiap proses rekam lapangan dan pengiriman siaran langsung (live streaming / breaking news).',
    keyTip: 'Gunakan SDI untuk jalur kabel panjang karena memiliki kunci pengaman (BNC lock) dan anti-interferensi.',
  },
];

export const CREW_ROLES: CrewRoleItem[] = [
  {
    id: 'cameraperson',
    roleName: 'Juru Kamera (Camera Person / VJ)',
    context: 'Breaking News',
    responsibilities: [
      'Menjaga komposisi gambar (rule of thirds & headroom), fokus tajam, dan kestabilan shot.',
      'Memastikan status rekaman (REC), ruang kartu memori, dan level baterai aman.',
    ],
    coordination: 'Memberi isyarat tangan atau aba-aba singkat kepada reporter saat gambar siap (rolling) atau ada gangguan frame.',
  },
  {
    id: 'audioperson',
    roleName: 'Penata Suara (Audio Engineer)',
    context: 'Wawancara Lapangan',
    responsibilities: [
      'Memilih dan memasang mikrofon (lavalier, handheld, atau boom shotgun) sesuai kondisi kebisingan.',
      'Memantau suara secara langsung lewat headphone tertutup agar bebas desis angin dan clipping.',
    ],
    coordination: 'Memastikan sinkronisasi input suara ke kamera dan melakukan cek suara (sound check) sebelum wawancara dimulai.',
  },
  {
    id: 'reporter',
    roleName: 'Reporter / Presenter Lapangan',
    context: 'Wawancara Lapangan',
    responsibilities: [
      'Menyusun pertanyaan tajam dan memposisikan diri di sisi kamera agar narasumber tidak memunggungi lensa.',
      'Mengatur arah mikrofon handheld secara adil antara diri sendiri dan narasumber.',
    ],
    coordination: 'Berdiri sesuai garis pandang (eyeline) yang disepakati bersama juru kamera agar komposisi seimbang.',
  },
  {
    id: 'director-switcher',
    roleName: 'Pengarah Acara & Operator Switcher / CCU',
    context: 'Studio Berita',
    responsibilities: [
      'Mengatur perpindahan antar-kamera studio (Wide, Medium, Close-Up) secara halus.',
      'Menjaga kesamaan warna, eksposur, dan sinkronisasi sinyal antara kamera, teleprompter, dan grafis.',
    ],
    coordination: 'Memberi aba-aba jelas ("Standby Cam 2... Take Cam 2") melalui interkom studio kepada kru lantai.',
  },
];

export const DSLR_VS_MIRRORLESS_SPECS: DslrMirrorlessSpec[] = [
  {
    aspect: 'Mekanisme Cermin & Jendela Bidik',
    dslr: 'Menggunakan cermin pantul (reflex mirror) dan pentaprisma menuju Optical Viewfinder (OVF). Saat video merekam, cermin terangkat sehingga OVF mati dan harus memakai layar LCD.',
    mirrorless: 'Tanpa cermin mekanis. Cahaya langsung jatuh ke sensor dan ditampilkan secara waktu nyata pada Electronic Viewfinder (EVF) maupun layar LCD.',
    productionImpact: 'Mirrorless memungkinkan juru kamera mengintip simulasi eksposur, fokus peaking, dan histogram langsung di jendela bidik mata saat terik matahari.',
  },
  {
    aspect: 'Ukuran & Bobot Bodi',
    dslr: 'Bodi lebih tebal dan berat karena ruang kotak cermin dan prisma di dalamnya.',
    mirrorless: 'Bodi lebih ramping dan ringan karena jarak flange (lensa ke sensor) jauh lebih pendek.',
    productionImpact: 'Mirrorless lebih nyaman dipasang di gimbal ringan, drone kecil, atau dibawa seharian untuk liputan dokumenter.',
  },
  {
    aspect: 'Sistem Autofokus Video',
    dslr: 'OVF memakai sensor AF terpisah; saat mode video (Live View), model lama sering lambat (contrast-detect), meski model modern memiliki Dual Pixel AF.',
    mirrorless: 'Menggunakan Phase-Detection AF (PDAF) langsung di permukaan sensor lengkap dengan pelacakan mata manusia, hewan, dan kendaraan.',
    productionImpact: 'Mirrorless sangat unggul menjaga fokus subjek bergerak saat wawancara sambil berjalan.',
  },
  {
    aspect: 'Rana Mekanis vs Rolling Shutter',
    dslr: 'Memiliki rana mekanis untuk foto; saat video membaca baris sensor secara berurutan (rolling shutter).',
    mirrorless: 'Mendukung rana mekanis maupun rana elektronik senyap (silent shutter), dengan sensor stacked terbaru mengurangi efek jello/miring.',
    productionImpact: 'Saat melakukan pan cepat, rolling shutter berlebih dapat membuat tiang tampak miring; perlu gerakan pan yang terukur.',
  },
  {
    aspect: 'Daya Tahan Baterai & Pengelolaan Panas',
    dslr: 'Baterai sangat awet karena OVF tidak memakai daya listrik layar.',
    mirrorless: 'Konsumsi daya lebih tinggi karena sensor dan EVF aktif terus-menerus, serta perlu perhatian manajemen panas saat merekam 4K durasi panjang.',
    productionImpact: 'Selalu bawa baterai cadangan atau gunakan adaptor daya eksternal/USB-C PD untuk produksi video berdurasi panjang.',
  },
  {
    aspect: 'Kesesuaian untuk Foto & Video/TV',
    dslr: 'Kuat untuk fotografi aksi/jurnalistik foto dengan respon bidik optik tanpa jeda (zero lag).',
    mirrorless: 'Menjadi standar hibrida modern untuk produksi konten TV ringan, wawancara, dokumenter, hingga b-roll sinematik.',
    productionImpact: 'Sekolah kejuruan PSPT kini mengutamakan penguasaan Mirrorless hibrida sekaligus tetap memahami prinsip dasar DSLR.',
  },
];

export const EXPOSURE_TRIANGLE_FACTS = [
  {
    id: 'aperture',
    name: 'Aperture (Bukaan Diafragma / f-stop)',
    unit: 'f/1.8 – f/16',
    effectLight: 'Angka f kecil (misal f/1.8) membuka diafragma lebar sehingga cahaya masuk lebih banyak (gambar lebih terang).',
    effectVisual: 'Angka f kecil menghasilkan latar belakang kabur (shallow depth of field); angka f besar (f/8–f/11) membuat latar depan hingga belakang sama tajam.',
  },
  {
    id: 'shutter',
    name: 'Shutter Speed (Kecepatan Rana)',
    unit: '1/25 – 1/1000 detik',
    effectLight: 'Semakin lambat rana terbuka (misal 1/25s), semakin banyak cahaya masuk; semakin cepat (1/1000s), cahaya masuk makin sedikit.',
    effectVisual: 'Aturan 180° Video: pada 25 fps gunakan shutter 1/50s untuk gerak alami. Shutter sangat cepat membekukan gerakan olahraga tetapi tampak patah-patah pada dialog.',
  },
  {
    id: 'iso',
    name: 'ISO (Sensitivitas Sensor)',
    unit: 'ISO 100 – 6400+',
    effectLight: 'Meningkatkan ISO menaikkan penguatan sinyal elektronik sensor agar gambar lebih terang di ruang gelap.',
    effectVisual: 'ISO terlalu tinggi memunculkan bintik kasar (noise/grain) dan menurunkan ketajaman warna; gunakan ISO serendah mungkin sesuai pencahayaan.',
  },
];

export const SUPPORT_GEAR_ITEMS: SupportGearItem[] = [
  {
    id: 'tripod-fluid',
    name: 'Tripod + Fluid Head',
    category: 'penyangga',
    recommendedMovements: ['Static Shot', 'Pan (Kiri-Kanan)', 'Tilt (Atas-Bawah)'],
    description:
      'Penyangga berkaki tiga dengan kepala cairan kental (fluid head) yang meredam hentakan tangan sehingga gerakan geser horizontal (pan) dan vertikal (tilt) sangat halus.',
    safetyNote: 'Pastikan gelembung level (spirit level) berada tepat di tengah dan kunci pelat cepat (quick-release plate) berbunyi klik sebelum melepas pegangan kamera.',
  },
  {
    id: 'monopod',
    name: 'Monopod Video (Berkaki Satu)',
    category: 'penyangga',
    recommendedMovements: ['Static Cepat', 'Pan Ringan', 'Pindah Posisi Cepat'],
    description:
      'Tiang penyangga tunggal dengan kaki cakar mini di bawah. Sangat gesit dibawa di tengah kerumunan berita atau acara olahraga ketika tripod kaki tiga terlalu memakan tempat.',
    safetyNote: 'Jangan pernah meninggalkan kamera berdiri sendiri di atas monopod tanpa dipegang!',
  },
  {
    id: 'gimbal',
    name: 'Gimbal / 3-Axis Stabilizer',
    category: 'stabilizer',
    recommendedMovements: ['Tracking / Follow Shot', 'Walking Shot', 'Orbiting'],
    description:
      'Penstabil bermotor tiga sumbu (pan, tilt, roll) yang menjaga kamera tetap datar dan bebas guncangan ketika juru kamera berjalan atau berlari mengikuti subjek.',
    safetyNote: 'Seimbangkan (balance) kamera di ketiga sumbu sebelum menyalakan motor gimbal agar motor tidak panas dan cepat rusak.',
  },
  {
    id: 'slider-dolly',
    name: 'Slider & Kamera Dolly',
    category: 'gerakan',
    recommendedMovements: ['Dolly In / Out', 'Trucking (Geser Samping)', 'Crab'],
    description:
      'Rel penggeser portabel (slider) atau kereta beroda (dolly) yang menggerakkan seluruh badan kamera mendekat, menjauh, atau menyamping sejajar objek secara presisi.',
    safetyNote: 'Periksa kerataan lintasan rel atau kebersihan lantai studio sebelum mendorong dolly agar gambar tidak bergetar.',
  },
  {
    id: 'pedestal-crane',
    name: 'Studio Pedestal & Crane / Jib',
    category: 'gerakan',
    recommendedMovements: ['Pedestal Up / Down', 'Crane / Arc', 'Trucking Studio'],
    description:
      'Pedestal memungkinkan pengangkatan kolom kamera secara halus di lantai studio rata, sedangkan Crane/Jib mengangkat kamera tinggi melayang untuk sudut dramatis.',
    safetyNote: 'Periksa beban penyeimbang (counterweight) pada jib/crane dan pastikan area ayunan lengan bebas dari kru serta lampu gantung.',
  },
  {
    id: 'follow-matte',
    name: 'Follow Focus & Matte Box',
    category: 'optik-daya',
    recommendedMovements: ['Rack Focus Presisi', 'Kontrol Silau Cahaya'],
    description:
      'Follow Focus menyediakan tuas putar presisi untuk memindahkan titik fokus antar-objek; Matte Box menahan cahaya liar (lens flare) dan menampung filter ND/polarizer.',
    safetyNote: 'Pasang bendera samping (french flag) matte box dengan kencang agar tidak jatuh mengenai lensa saat kamera menunduk.',
  },
  {
    id: 'monitor-power',
    name: 'External Monitor / Field Recorder & Baterai V-Mount',
    category: 'optik-daya',
    recommendedMovements: ['Pemantauan Fokus & Eksposur', 'Produksi Durasi Panjang'],
    description:
      'Layar monitor eksternal berfitur waveform, false color, dan focus peaking mempermudah pembacaan eksposur akurat; baterai V-Mount memasok daya tahan lama ke kamera, monitor, dan pemancar.',
    safetyNote: 'Gunakan kabel daya bertegangan sesuai spesifikasi kamera agar tidak merusak papan sirkuit.',
  },
];

export const MOVEMENT_GUIDE = [
  {
    movement: 'Pan (Panning)',
    meaning: 'Kamera menoleh ke kiri atau kanan di atas poros tetap.',
    bestSupport: 'Tripod dengan Fluid Head',
    tip: 'Atur hambatan (drag) fluid head agar gerakan awal dan berhenti tidak tersentak.',
  },
  {
    movement: 'Tilt (Tilting)',
    meaning: 'Kamera mendongak ke atas atau menunduk ke bawah di atas poros tetap.',
    bestSupport: 'Tripod dengan Fluid Head + Counterbalance',
    tip: 'Pastikan tuas kunci tilt seimbang agar kamera tidak langsung menukik.',
  },
  {
    movement: 'Dolly / Track',
    meaning: 'Seluruh posisi kamera bergerak mendekati atau menjauhi subjek.',
    bestSupport: 'Slider, Dolly Track, atau Gimbal',
    tip: 'Berbeda dengan zoom optik, dolly mengubah perspektif ruang latar depan dan belakang secara nyata.',
  },
  {
    movement: 'Pedestal (Boom Up/Down)',
    meaning: 'Seluruh bodi kamera naik atau turun secara vertikal sejajar lantai.',
    bestSupport: 'Studio Pedestal atau Tripod Kolom Hidrolik',
    tip: 'Jaga ketinggian mata narasumber saat narasumber berdiri atau duduk.',
  },
  {
    movement: 'Crane / Jib',
    meaning: 'Kamera bergerak melengkung tinggi atau rendah menyapu area luas.',
    bestSupport: 'Camera Crane / Jib Arm',
    tip: 'Ideal untuk adegan pembuka (opening shot) acara musik atau panggung studio besar.',
  },
  {
    movement: 'Follow / Walking Shot',
    meaning: 'Mengikuti narasumber yang sedang berjalan di lorong atau lokasi liputan.',
    bestSupport: 'Gimbal 3-Axis atau Shoulder Rig',
    tip: 'Gunakan teknik berjalan "ninja walk" (lutut sedikit ditekuk, tumit mendarat lembut) untuk meredam ayunan vertikal.',
  },
];
