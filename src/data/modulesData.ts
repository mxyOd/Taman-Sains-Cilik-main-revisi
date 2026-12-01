import { ScienceModule, StickerItem } from '../types/science';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_taman_sains_1796121474179.jpg',
  alt: 'Ilustrasi anak-anak bermain sambil bereksperimen di Taman Sains Cilik dengan perahu air, botol warna pelangi, dan bunga matahari',
};

export const STICKERS: StickerItem[] = [
  {
    id: 'stiker-warna-virtual',
    labId: 'warna',
    kind: 'virtual',
    title: 'Pelukis Pelangi',
    subtitle: 'Berhasil mencampur 3 warna baru di Lab Warna',
    color: '#E11D48',
    unlockHint: 'Campurkan warna di Lab Warna hingga menemukan 3 warna campuran baru.',
  },
  {
    id: 'stiker-warna-nyata',
    labId: 'warna',
    kind: 'nyata',
    title: 'Penjelajah Tisu Pelangi',
    subtitle: 'Menyelesaikan eksperimen nyata Air Berjalan',
    color: '#F59E0B',
    unlockHint: 'Selesaikan semua langkah Coba Nyata pada modul Warna Pelangi.',
  },
  {
    id: 'stiker-apung-virtual',
    labId: 'apung',
    kind: 'virtual',
    title: 'Kapten Kolam Cilik',
    subtitle: 'Menguji 5 benda dan rahasia Air Garam',
    color: '#0284C7',
    unlockHint: 'Uji minimal 5 benda di Kolam Terapung dan coba fitur Air Garam.',
  },
  {
    id: 'stiker-apung-nyata',
    labId: 'apung',
    kind: 'nyata',
    title: 'Detektif Baskom Air',
    subtitle: 'Menguji benda-benda di rumah bersama orang tua',
    color: '#0EA5E9',
    unlockHint: 'Selesaikan semua langkah Coba Nyata pada modul Kolam Terapung.',
  },
  {
    id: 'stiker-tanaman-virtual',
    labId: 'tanaman',
    kind: 'virtual',
    title: 'Sahabat Bunga Matahari',
    subtitle: 'Merawat biji hingga mekar sempurna di Hari ke-10',
    color: '#059669',
    unlockHint: 'Beri air dan cahaya matahari hingga bunga mekar di Hari ke-10.',
  },
  {
    id: 'stiker-tanaman-nyata',
    labId: 'tanaman',
    kind: 'nyata',
    title: 'Petani Kecambah Cilik',
    subtitle: 'Menanam kacang hijau di gelas bening',
    color: '#10B981',
    unlockHint: 'Selesaikan semua langkah Coba Nyata pada modul Taman Tumbuh.',
  },
  {
    id: 'stiker-cuaca-virtual',
    labId: 'cuaca',
    kind: 'virtual',
    title: 'Penjaga Awan & Pelangi',
    subtitle: 'Menciptakan penguapan, hujan, dan pelangi ceria',
    color: '#7C3AED',
    unlockHint: 'Turunkan hujan lalu munculkan pelangi di Pabrik Awan.',
  },
  {
    id: 'stiker-cuaca-nyata',
    labId: 'cuaca',
    kind: 'nyata',
    title: 'Pembuat Hujan Toples',
    subtitle: 'Berhasil membuat hujan mini di dalam toples',
    color: '#0284C7',
    unlockHint: 'Selesaikan semua langkah Coba Nyata pada modul Pabrik Awan.',
  },
];

export const SCIENCE_MODULES: ScienceModule[] = [
  {
    id: 'warna',
    title: 'Laboratorium Warna Pelangi',
    shortTitle: 'Warna Pelangi',
    topicTag: 'Warna & Cahaya',
    ageRange: 'Usia 4–8 Tahun',
    guideName: 'Lala si Kelinci Pelangi',
    guideRole: 'Pelukis Taman',
    storyPrompt:
      'Halo! Lala ingin melukis pelangi yang cerah, tetapi di meja hanya ada warna Merah, Kuning, Biru, Putih, dan Hitam. Yuk bantu Lala meneteskan cat ke dalam gelas untuk menemukan warna baru!',
    imageSrc: '/src/assets/images/lab_warna_pelangi_1796121475152.jpg',
    imageAlt: 'Kelinci putih Lala mencampur cat warna merah, kuning, dan biru dalam gelas kaca',
    accentHex: '#E11D48',
    virtualStickerId: 'stiker-warna-virtual',
    realWorld: {
      title: 'Eksperimen Air Berjalan Pelangi',
      duration: '15 Menit',
      companionNote: 'Bermain bersama Ibu, Ayah, atau Guru',
      safetyTip: 'Gunakan pewarna makanan yang aman dan alasi meja dengan koran atau lap kain.',
      stickerId: 'stiker-warna-nyata',
      materials: [
        { id: 'm1', name: '3–5 Gelas Bening', quantity: 'Secukupnya', note: 'Boleh gelas plastik bening' },
        { id: 'm2', name: 'Air Putih Bersih', quantity: '1/2 gelas', note: 'Isi di gelas ke-1, ke-3, ke-5' },
        { id: 'm3', name: 'Pewarna Makanan', quantity: 'Merah, Kuning, Biru', note: '3–4 tetes per warna' },
        { id: 'm4', name: 'Tisu Dapur Lipat', quantity: '4 lembar', note: 'Lipat memanjang seperti jembatan' },
      ],
      steps: [
        {
          id: 'w-step-1',
          title: 'Siapkan Gelas Berjajar',
          instruction: 'Susun 5 gelas berjajar. Isi gelas nomor 1, 3, dan 5 dengan air setengah penuh, biarkan gelas 2 dan 4 tetap kosong.',
        },
        {
          id: 'w-step-2',
          title: 'Teteskan Warna Dasar',
          instruction: 'Berikan pewarna merah pada gelas 1, kuning pada gelas 3, dan biru pada gelas 5 lalu aduk perlahan.',
        },
        {
          id: 'w-step-3',
          title: 'Pasang Jembatan Tisu',
          instruction: 'Lipat tisu dapur memanjang, lalu celupkan ujungnya menghubungkan gelas 1 ke 2, 2 ke 3, 3 ke 4, dan 4 ke 5.',
        },
        {
          id: 'w-step-4',
          title: 'Amati Air Berjalan',
          instruction: 'Tunggu 10–15 menit. Lihat bagaimana air berwarna memanjat tisu dan bercampur di gelas kosong membentuk warna oranye dan hijau!',
        },
      ],
      whyItHappens:
        'Air bisa merambat naik melalui celah-celah kecil pada serat tisu. Saat dua warna bertemu di gelas kosong, keduanya bercampur menjadi warna baru!',
      parentQuestions: [
        'Menurutmu, warna apa yang muncul saat air merah dan kuning bertemu?',
        'Mengapa tisu yang tadinya putih bisa berubah menjadi berwarna?',
      ],
    },
  },
  {
    id: 'apung',
    title: 'Kolam Terapung atau Tenggelam?',
    shortTitle: 'Apung & Tenggelam',
    topicTag: 'Air & Benda',
    ageRange: 'Usia 4–8 Tahun',
    guideName: 'Kiko si Kumbang Peneliti',
    guideRole: 'Kapten Kolam',
    storyPrompt:
      'Kiko ingin berlayar menyeberangi kolam taman. Kira-kira benda mana saja yang bisa mengapung di atas air dan benda mana yang langsung tenggelam ke dasar pasir?',
    imageSrc: '/src/assets/images/kolam_apung_tenggelam_1796121475928.jpg',
    imageAlt: 'Kumbang Kiko mengamati bebek karet dan perahu kertas yang mengapung di kolam sementara batu tenggelam',
    accentHex: '#0284C7',
    virtualStickerId: 'stiker-apung-virtual',
    realWorld: {
      title: 'Detektif Baskom Air di Rumah',
      duration: '15 Menit',
      companionNote: 'Aktivitas seru di teras atau kamar mandi',
      safetyTip: 'Selalu dampingi anak saat bermain air dan gunakan benda yang tidak tajam.',
      stickerId: 'stiker-apung-nyata',
      materials: [
        { id: 'a1', name: 'Baskom Besar', quantity: '1 buah', note: 'Isi dengan air jernih' },
        { id: 'a2', name: 'Sendok Logam & Batu', quantity: 'Masing-masing 1', note: 'Benda padat dan berat' },
        { id: 'a3', name: 'Mainan Plastik / Apel / Daun', quantity: '3–4 benda', note: 'Benda ringan atau berongga' },
        { id: 'a4', name: 'Telur & Garam Dapur', quantity: '1 telur + 4 sdm garam', note: 'Untuk rahasia air laut!' },
      ],
      steps: [
        {
          id: 'a-step-1',
          title: 'Tebak Sebelum Celup',
          instruction: 'Pegang tiap benda sebelum dimasukkan ke baskom. Ajak anak menebak: apakah benda ini akan mengapung atau tenggelam?',
        },
        {
          id: 'a-step-2',
          title: 'Uji Satu per Satu',
          instruction: 'Masukkan daun, mainan plastik, batu, dan sendok perlahan ke air. Kelompokkan mana yang tetap di atas dan mana yang jatuh ke dasar.',
        },
        {
          id: 'a-step-3',
          title: 'Trik Ajaib Telur & Garam',
          instruction: 'Masukkan telur mentah ke gelas air tawar (telur akan tenggelam). Lalu keluarkan, larutkan 4 sendok garam, dan masukkan telur lagi!',
        },
      ],
      whyItHappens:
        'Benda yang lebih ringan atau memiliki banyak rongga udara seperti perahu kayu terdorong naik oleh air sehingga mengapung. Menambah garam membuat air menjadi lebih padat dan kuat mengangkat telur!',
      parentQuestions: [
        'Mengapa kapal laut yang besar dari besi bisa mengapung sementara koin kecil tenggelam?',
        'Apa perbedaan yang terjadi pada telur sebelum dan sesudah air diberi garam?',
      ],
    },
  },
  {
    id: 'tanaman',
    title: 'Taman Tumbuh Ajaib',
    shortTitle: 'Tumbuh Tanaman',
    topicTag: 'Makhluk Hidup',
    ageRange: 'Usia 4–8 Tahun',
    guideName: 'Bimo si Beruang Kebun',
    guideRole: 'Sahabat Kebun',
    storyPrompt:
      'Bimo baru saja menanam satu biji bunga matahari di tanah yang subur. Ayo atur cahaya matahari, siram air secukupnya, dan lihat bagaimana akar serta daunnya tumbuh dari hari ke hari!',
    imageSrc: '/src/assets/images/taman_tumbuh_ajaib_1796121475887.jpg',
    imageAlt: 'Beruang kecil Bimo menyiram bunga matahari di kebun dengan penampang akar di dalam tanah',
    accentHex: '#059669',
    virtualStickerId: 'stiker-tanaman-virtual',
    realWorld: {
      title: 'Menanam Kecambah Kacang Hijau',
      duration: '5 Hari Pengamatan',
      companionNote: 'Proyek kebun mini di dekat jendela',
      safetyTip: 'Jaga kapas tetap lembap, jangan sampai tergenang terlalu banyak air agar biji tidak membusuk.',
      stickerId: 'stiker-tanaman-nyata',
      materials: [
        { id: 't1', name: 'Gelas Plastik Bening', quantity: '1 buah', note: 'Agar akar mudah dilihat' },
        { id: 't2', name: 'Kapas Wajah Bersih', quantity: '4–5 lembar', note: 'Sebagai pengganti tanah' },
        { id: 't3', name: 'Biji Kacang Hijau', quantity: '5–6 butir', note: 'Pilih biji yang utuh' },
        { id: 't4', name: 'Air Secukupnya', quantity: '1 sendok makan/hari', note: 'Untuk membasahi kapas' },
      ],
      steps: [
        {
          id: 't-step-1',
          title: 'Siapkan Kasur Kapas',
          instruction: 'Letakkan kapas di dasar gelas bening lalu basahi sedikit dengan air hingga terasa lembap, bukan tergenang.',
        },
        {
          id: 't-step-2',
          title: 'Tanam Biji Kacang Hijau',
          instruction: 'Taruh 5 biji kacang hijau di atas kapas basah dengan jarak berjauhan, lalu letakkan gelas di dekat jendela yang terang.',
        },
        {
          id: 't-step-3',
          title: 'Amati Setiap Pagi',
          instruction: 'Lihat perubahan tiap hari: kulit biji pecah di hari ke-2, akar kecil turun ke kapas, lalu batang berdaun hijau muncul di hari ke-4 dan ke-5!',
        },
      ],
      whyItHappens:
        'Biji membutuhkan air agar kulitnya melunak dan tunasnya bangun, serta cahaya matahari untuk membantu daun membuat makanan agar tanaman tumbuh tinggi.',
      parentQuestions: [
        'Bagian mana yang keluar lebih dulu dari biji: akar atau daun?',
        'Ke arah mana batang tanaman tumbuh saat diletakkan dekat jendela?',
      ],
    },
  },
  {
    id: 'cuaca',
    title: 'Pabrik Awan & Hujan Ceria',
    shortTitle: 'Awan & Hujan',
    topicTag: 'Cuaca & Alam',
    ageRange: 'Usia 5–8 Tahun',
    guideName: 'Nira si Awan Penjelajah',
    guideRole: 'Penjaga Langit',
    storyPrompt:
      'Dari mana datangnya rintik hujan yang menyiram bunga di bukit? Ayo naikkan panas matahari, tiupkan angin lembut, dan dinginkan langit untuk membuat awan hujan dan pelangi!',
    imageSrc: '/src/assets/images/pabrik_awan_hujan_1796121476971.jpg',
    imageAlt: 'Pemandangan bukit hijau, danau biru, awan hujan, sinar matahari, dan pelangi melengkung',
    accentHex: '#7C3AED',
    virtualStickerId: 'stiker-cuaca-virtual',
    realWorld: {
      title: 'Hujan Mini di Dalam Toples',
      duration: '10 Menit',
      companionNote: 'Demonstrasi langsung bersama orang tua/guru',
      safetyTip: 'Gunakan air hangat kuku (bukan air mendidih) yang dituangkan oleh orang dewasa.',
      stickerId: 'stiker-cuaca-nyata',
      materials: [
        { id: 'c1', name: 'Toples Kaca Bening', quantity: '1 buah', note: 'Bisa memakai gelas kaca tinggi' },
        { id: 'c2', name: 'Air Hangat', quantity: '1/3 toples', note: 'Untuk menghasilkan uap hangat' },
        { id: 'c3', name: 'Piring Kecil & Es Batu', quantity: '4–5 kotak es', note: 'Diletakkan di atas mulut toples' },
        { id: 'c4', name: 'Pewarna Biru & Busa Cukur', quantity: 'Opsional', note: 'Untuk simulasi awan kapas' },
      ],
      steps: [
        {
          id: 'c-step-1',
          title: 'Tuang Air Hangat',
          instruction: 'Minta bantuan orang tua menuangkan air hangat ke sepertiga bagian toples kaca hingga dinding kaca mulai berembun.',
        },
        {
          id: 'c-step-2',
          title: 'Tutup dengan Piring Es Batu',
          instruction: 'Taruh piring kecil terbalik di atas mulut toples, lalu letakkan 4–5 potong es batu di atas piring tersebut.',
        },
        {
          id: 'c-step-3',
          title: 'Saksikan Rintik Hujan Turun',
          instruction: 'Amati selama 3–5 menit! Uap hangat naik menyentuh piring dingin, berkumpul jadi titik air besar, lalu menetes jatuh seperti hujan.',
        },
      ],
      whyItHappens:
        'Matahari menghangatkan air danau sehingga menguap naik ke langit. Saat uap bertemu udara dingin di atas, ia berubah menjadi awan dan jatuh kembali sebagai hujan!',
      parentQuestions: [
        'Mengapa bisa muncul titik-titik air di bawah piring yang berisi es batu?',
        'Kapan kita paling sering melihat pelangi muncul di langit setelah hujan?',
      ],
    },
  },
];
