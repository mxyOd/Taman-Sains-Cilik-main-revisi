# Taman Sains Cilik — Platform Eksperimen Sains Sambil Bermain

**Taman Sains Cilik** adalah platform pembelajaran digital interaktif untuk anak usia dini (PAUD, Taman Kanak-Kanak, dan SD awal) yang menggabungkan visualisasi cerita bergambar, simulasi eksperimen virtual yang responsif, dan panduan praktik nyata di rumah atau sekolah dalam pendekatan *pembelajaran sambil bermain*.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> Seluruh keputusan utama berikut telah disesuaikan dengan preferensi Anda pada tahap klarifikasi sebelumnya dan siap ditinjau sebelum proses pembangunan dimulai.

- **Tema Visual & Nuansa**: Pendidikan anak usia dini yang ceria, bernuansa buku cerita alam yang cerah dan bersahabat—menghindari tampilan kaku atau monoton.
- **Fokus Bidang Sains**: Konsep sains sehari-hari yang dekat dengan dunia anak usia dini dan taman kanak-kanak (warna, benda mengapung/tenggelam, pertumbuhan tanaman, dan siklus cuaca/hujan).
- **Target Pengguna**: Anak PAUD, TK, dan SD awal bersama orang tua atau guru pendamping dengan visualisasi cerita dan eksplorasi visual.
- **Jembatan Virtual & Nyata**: Pendekatan **pembelajaran sambil bermain** yang memadukan lab simulasi virtual dengan misi **"Coba Nyata!"** menggunakan bahan sederhana di rumah/kelas serta pengumpulan stiker pencapaian.

---

### 1. Overview & Core Concept

- **What It Does**: Anak diajak masuk ke empat sudut taman bermain sains virtual yang dipandu oleh narasi cerita singkat dan tokoh sahabat penjelajah. Di setiap modul, anak dapat menyentuh, menggeser, mencampur, dan mengamati reaksi visual secara langsung, lalu melanjutkan rasa ingin tahunya lewat misi eksperimen nyata menggunakan alat rumah tangga sederhana.
- **Target Audience / Persona**:
  - **Anak Usia Dini (4–8 tahun)**: Belajar melalui rasa ingin tahu, warna cerah, animasi sebab-akibat langsung, dan bantuan suara narasi (*Bacakan Cerita*).
  - **Orang Tua & Guru PAUD/TK/SD Awal**: Mendapatkan panduan praktis "Coba Nyata!" lengkap dengan daftar bahan aman, langkah bermain bersama, dan pertanyaan pemantik diskusi anak.
- **Key Value**: Mengubah konsep sains abstrak menjadi pengalaman bermain yang menyentuh indera visual dan motorik anak, sekaligus menjembatani waktu layar (*screen time*) menjadi aktivitas fisik nyata bersama keluarga atau teman sekelas.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Gerbang Taman Cerita (Beranda)**: Anak disambut oleh ilustrasi taman bermain sains yang hidup dengan empat pintu petualangan utama dan progres stiker yang sudah dikumpulkan.
  2. **Zona Simulasi Interaktif (Two-Zone Sandbox)**:
     - *Sisi Kiri/Atas (65% Kanvas Interaktif)*: Panggung visual animasi penuh warna tempat eksperimen berlangsung secara langsung.
     - *Sisi Kanan/Bawah (35% Dek Kontrol & Cerita)*: Kartu cerita pembuka dengan tombol **Bacakan Cerita** (audio Bahasa Indonesia), tombol/slider besar ramah jari anak, dan kotak penemuan langsung (*Apa yang Terjadi?*).
  3. **Misi "Coba Nyata!" (Praktikum Bermain)**: Dari setiap modul simulasi, pengguna dapat berpindah ke tab **Coba Nyata di Rumah**, berisi ilustrasi alat & bahan aman (misalnya air, tisu, gelas bening, kacang hijau, batu, daun), langkah bermain bergambar, dan kotak centang keberhasilan.
  4. **Buku Stiker Penjelajah**: Menyelesaikan tantangan mini di simulasi virtual atau mencentang praktik nyata akan membuka stiker sains bergambar dengan animasi perayaan singkat, tersimpan otomatis di peramban.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: **Sunlit Storybook Playground** — hangat, taktil, ilustratif layaknya buku cerita sains bergambar modern, dengan elemen interaktif berukuran besar dan kontras jelas.
  - *Color Palette & Mood* (Disiplin 60-30-10):
    - **60% Kanvas Utama**: Putih gading lembut dan bersih (`#FAF8F2` / `--background`) yang nyaman di mata anak.
    - **30% Permukaan Struktural**: Kartu putih bersih (`#FFFFFF` / `--surface`) dan aksen latar lembut (`#F1F5EE`) dengan garis tepi halus (`#E2E8DF`), tanpa tumpukan bayangan berlebihan.
    - **10% Aksen Interaktif**: Biru Langit Cerah (`#0284C7` / `--primary`) untuk aksi utama, Kuning Mentari (`#F59E0B`), Hijau Padang Rumput (`#059669`), dan Merah Beri (`#E11D48`) untuk pembeda state/reaksi—selalu dipadukan dengan teks dan ikon agar ramah bagi semua anak.
  - *Typography & Hierarchy*:
    - **Display & Judul Cerita**: `Bricolage Grotesque` (ekspresif, membulat bersahabat, mudah dibaca anak).
    - **Teks Bacaan & Tombol**: `Plus Jakarta Sans` (bersih, lapang, ukuran minimum 15–16px dengan tombol ramah sentuh $\ge 44\text{px}$).
    - **Angka Pengukuran**: `JetBrains Mono` dengan `tabular-nums` untuk penghitung hari tumbuh tanaman, suhu cuaca, dan skor pencapaian stiker.
  - *Component Styling & Layout*:
    - Header 3 zona yang ringkas: Wordmark **Taman Sains Cilik**, 4 tautan navigasi satu baris (*Beranda*, *Eksperimen*, *Coba Nyata*, *Buku Stiker*), dan 1 tombol utama (*Mulai Bermain*).
    - Metadata ditampilkan sebagai teks bersih tanpa tempelan pil/badge berlebihan agar anak tidak terdistraksi.

- **Interactive Feedback & Motion**:
  - Umpan balik instan $\le 200\text{ms}$ saat anak menekan tombol atau menarik penggeser (tetesan air jatuh, gelembung naik, bunga mekar, warna berputar menyatu).
  - Animasi menggunakan properti halus (`transform` dan `opacity`) serta menghormati preferensi aksesibilitas gerak minimal.
  - Dukungan suara narasi **Bacakan Cerita** (memanfaatkan sintesis suara peramban Bahasa Indonesia dengan tombol Putar/Henti yang jelas).

---

### 3. Key Product Decisions & Trade-Offs

- **Empat Modul Sains Terfokus untuk PAUD–SD Awal**:
  - *Chosen Approach*: Menghadirkan 4 laboratorium bermain yang lengkap dan mendalam:
    1. **Laboratorium Warna Pelangi**: Mencampur warna primer (Merah, Kuning, Biru) dan kecerahan (Putih/Hitam) menjadi warna baru + misi nyata *Air Berjalan di Tisu*.
    2. **Kolam Terapung & Tenggelam**: Menjatuhkan beragam benda nyata (bebek karet, batu, apel, kunci besi, perahu kertas, spons) ke dalam kolam air + opsi air tawar vs air garam + misi nyata *Detektif Baskom Air*.
    3. **Taman Tumbuh Ajaib**: Mengatur sinar matahari, menyiram air, dan menggeser waktu hari untuk melihat biji tumbuh menjadi bunga mekar + misi nyata *Kecambah Kacang Hijau*.
    4. **Pabrik Awan & Hujan**: Mengatur panas matahari dan dingin awan untuk melihat penguapan, pembentukan awan, turunnya hujan, hingga munculnya pelangi + misi nyata *Hujan Mini dalam Toples*.
  - *Why*: Keempat topik ini merupakan fondasi kurikulum sains PAUD/TK/SD awal yang paling aman, visual, dan mudah dipraktikkan langsung di rumah tanpa alat lab khusus.
  - *Alternatives Considered*: Memasukkan topik fisika atau kimia tingkat lanjut (seperti rangkaian listrik rumit atau tabel periodik) yang terlalu abstrak untuk usia 4–8 tahun.

- **Tanpa Login & Penyimpanan Progres Lokal**:
  - *Chosen Approach*: Menyimpan koleksi stiker, status tantangan selesai, dan catatan praktik nyata anak langsung di `localStorage` peramban.
  - *Why*: Anak usia dini dapat langsung bermain tanpa hambatan membuat akun atau kata sandi, tetap aman secara privasi, dan instan dipakai guru di kelas maupun orang tua di rumah.
  - *Alternatives Considered*: Sistem akun pengguna berbasis server yang justru memperlambat akses awal bagi anak TK/PAUD.

- **Ilustrasi Kustom + Simulasi Interaktif Berbasis Kanvas/SVG**:
  - *Chosen Approach*: Mengombinasikan aset ilustrasi buku cerita berkualitas tinggi untuk sampul/karakter utama dengan panggung simulasi SVG/Canvas reaktif yang digerakkan langsung oleh interaksi pengguna.
  - *Why*: Gambar statis saja membuat pembelajaran pasif; kombinasi ilustrasi cerita dan simulasi interaktif menjamin respons seketika pada setiap klik dan geseran anak.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                         Taman Sains Cilik (Web App)                      │
│  ┌─────────────────────────┐          ┌───────────────────────────────┐  │
│  │  Navigasi Atas 3-Zona   │          │   Penyimpanan Lokal (Browser) │  │
│  │  Brand · Menu · Mulai   │          │   - Koleksi Stiker Terbuka    │  │
│  └────────────┬────────────┘          │   - Status Misi Nyata         │  │
│               │                       └───────────────┬───────────────┘  │
│               ▼                                       │                  │
│  ┌────────────────────────────────────────────────────┴───────────────┐  │
│  │                      Pengelola Tampilan Utama                      │  │
│  │   [Beranda Cerita]  │  [Arena Simulasi]  │  [Buku Stiker & Misi]   │  │
│  └──────────┬─────────────────────┬───────────────────────┬───────────┘  │
│             │                     │                       │              │
│             ▼                     ▼                       ▼              │
│  ┌──────────────────┐  ┌──────────────────────┐  ┌────────────────────┐  │
│  │ Panggung Kanvas  │  │ Dek Kontrol & Cerita │  │ Modul Coba Nyata!  │  │
│  │ - Lab Warna      │  │ - Narasi & Suara     │  │ - Alat & Bahan     │  │
│  │ - Kolam Apung    │◄─┤ - Slider & Tombol    ├─►│ - Langkah Bermain  │  │
│  │ - Taman Tumbuh   │  │ - Tantangan Mini     │  │ - Panduan Pendidik │  │
│  │ - Siklus Hujan   │  │ - Umpan Balik Visual │  │ - Checklist Stiker │  │
│  └──────────────────┘  └──────────────────────┘  └────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - **LabModule**: Identitas modul (`warna`, `apung`, `tanaman`, `cuaca`), nama sahabat pemandu, cerita pengantar, daftar misi tantangan virtual, serta data panduan praktik nyata (alat, langkah bergambar, tips pendampingan orang tua/guru).
  - **ExperimentProgressState**: Menyimpan daftar ID tantangan virtual yang telah dipecahkan, daftar langkah praktik nyata yang telah dicentang, dan daftar ID stiker yang berhasil dikumpulkan anak.
  - **ActiveSimulationState**: State reaktif masing-masing laboratorium (komposisi takaran warna, daftar benda di kolam & tingkat garam, kadar air/matahari/usia hari tanaman, serta intensitas panas/angin/suhu awan).

- **Interactive Component & State Mapping**:
  - Setiap kontrol di **Dek Kontrol & Cerita** (tombol warna, pilihan benda untuk dijatuhkan ke air, tombol siram/matahari, penggeser suhu/angin) terhubung langsung ke state simulasi yang menggerakkan animasi pada **Panggung Kanvas**.
  - Penyelesaian misi pencapaian (misalnya berhasil membuat warna hijau, menemukan 3 benda mengapung, memekarkan bunga matahari, atau menurunkan hujan pelangi) otomatis memicu penanda capaian, membuka stiker baru di **Buku Stiker**, dan menawarkan transisi ke **Modul Coba Nyata!** dengan checklist yang juga dapat membuka stiker praktik nyata.
  - Tombol **Bacakan Cerita** memicu *Web Speech API* (`id-ID`) dengan pembersihan otomatis saat pengguna berpindah modul atau menghentikan suara.
