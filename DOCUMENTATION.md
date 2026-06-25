# 📄 DOKUMENTASI BAHAN AJAR INTERAKTIF
## **Digital Smart: Literasi Digital untuk Mahasiswa**

Bahan Ajar Digital ini dirancang dan dikembangkan untuk memenuhi kriteria penilaian Ujian Akhir Semester (UAS) media pembelajaran interaktif. Dokumen ini berfungsi sebagai panduan teknis dan akademis untuk pengujian produk.

---

## 📂 1. Struktur Proyek

Proyek ini menggunakan arsitektur web statis front-end murni (HTML5, CSS3, ES6 JavaScript) yang sangat cepat, responsif, dan mudah dijalankan di peramban mana pun tanpa memerlukan ketergantungan (dependencies) eksternal yang kompleks.

```text
PENGEMBANGAN BAHAN AJAR/
│
├── index.html        # Struktur markup halaman, modul, kuis, evaluasi, dan sertifikat
├── style.css         # Desain premium, variabel tema (dark/light), layout responsif, & media cetak
├── script.js        # Logika aplikasi: rute tab, progress belajar, skor kuis/evaluasi, & jurnal refleksi
│
├── assets/
│   └── hero.jpg      # Ilustrasi digital utama beresolusi tinggi (Generated Asset)
│
└── PRD.md            # Product Requirements Document acuan
```

---

## 🎨 2. Panduan Desain & UI/UX

Desain aplikasi ini mengadopsi standar modern **Neumorphism & Glassmorphism** dengan fokus kenyamanan membaca materi:

*   **Tipografi:** Memanfaatkan Google Fonts **Outfit** (untuk judul agar terlihat futuristik dan tegas) dan **Poppins** (untuk paragraf agar mudah dibaca).
*   **Aksen Warna (Theme System):**
    *   *Biru (#3b82f6) & Indigo (#6366f1):* Melambangkan kepercayaan diri, teknologi, dan kecerdasan akademis.
    *   *Sian (#22d3ee):* Memberikan aksen futuristik pada tombol dan lencana.
*   **Dual-Theme Mode:** Mendukung perpindahan instan antara **Mode Terang (Light Mode)** yang cerah, bersih, dan berkelas tinggi (sebagai tema bawaan/default), serta **Mode Gelap (Dark Mode)** yang megah dan hemat daya. Sistem mengingat pilihan pengguna melalui `localStorage`.
*   **Responsive Layout:** Tampilan otomatis menyesuaikan diri pada perangkat desktop, tablet (iPad), hingga ponsel pintar (mobile phone). Menu samping (sidebar) akan terlipat menjadi menu laci (drawer) pada layar sentuh.
*   **Print Optimization:** Memiliki instruksi khusus CSS (`@media print`) sehingga ketika mahasiswa mencetak sertifikat, browser otomatis menyembunyikan navigasi, tombol, dan sidebar, lalu mencetak **hanya kartu sertifikat** secara presisi pada kertas.

---

## 🧩 3. Logika & Interaktivitas Aplikasi

Aplikasi ini diprogram secara modular menggunakan JavaScript murni (Vanilla JS):

1.  **Navigasi Berbasis Hash (Single Page App):**
    Berpindah halaman secara mulus menggunakan manipulasi DOM. Rute halaman tersinkronisasi dengan hash URL (`#home`, `#materi`, dll.) sehingga tombol *Back* pada browser tetap berfungsi normal.
2.  **Sistem Progres Belajar (Progress Tracking):**
    Setiap kali pengguna membaca materi subtopik (01, 02, atau 03), menyelesaikan Kuis Mini, atau mengisi Jurnal Refleksi, persentase progres di sidebar akan bertambah secara dinamis (0% -> 20% -> 40% -> 60% -> 80% -> 100%).
3.  **Kuis Mini Interaktif:**
    Menyediakan 3 soal pilihan ganda di halaman Aktivitas untuk umpan balik instan. Memilih jawaban benar/salah akan memicu perubahan warna tombol secara dramatis disertai kotak penjelasan ilmiah.
4.  **Jurnal Refleksi Mandiri:**
    Fitur evaluasi kualitatif. Input mahasiswa disimpan aman di `localStorage` peramban lokal sehingga tidak hilang saat halaman dimuat ulang. Mahasiswa dapat melihat histori refleksi mereka lengkap dengan tanggal, jam, serta opsi menghapus catatan.
5.  **Evaluasi Akhir & Pembuat Sertifikat:**
    *   Terdiri dari 5 soal pilihan ganda acak untuk mengukur kompetensi akhir.
    *   Skor akhir disajikan dalam bentuk animasi grafik lingkaran SVG dinamis.
    *   Batas kelulusan diatur sebesar **80%** (minimal 4 dari 5 jawaban benar).
    *   Jika lulus, tombol **Lihat Sertifikat** akan muncul. Sertifikat akan mencetak nama mahasiswa sesuai nama yang diinput pada kolom personalisasi di halaman Beranda.

---

## 🚀 4. Cara Menjalankan Aplikasi

Aplikasi ini tidak memerlukan instalasi server lokal. Anda dapat langsung membukanya di browser favorit Anda:

1.  Klik dua kali pada file [index.html](file:///G:/My%20Drive/PENDIDIKAN%20TEKNIK%20INFORMATIKA/RAIHAN/PENGEMBANGAN%20BAHAN%20AJAR/index.html) atau klik kanan lalu pilih **Open With** -> **Google Chrome**, **Firefox**, **Microsoft Edge**, atau **Safari**.
2.  Untuk mensimulasikan cetak sertifikat, selesaikan evaluasi dengan nilai minimal 80%, klik **Lihat Sertifikat**, lalu klik **Cetak Sertifikat** (atau gunakan kombinasi tombol `Ctrl + P`).

---

## 📊 5. Kesesuaian Komponen Penilaian UAS

| Komponen Penilaian | Implementasi pada Produk |
| :--- | :--- |
| **Kesesuaian Materi** | Menyajikan materi pokok 4 Pilar Literasi Digital Kominfo RI, manfaat akademis-profesional, dan analisis 3 studi kasus riil mahasiswa. |
| **Desain** | Glassmorphism, dual-theme toggler, font modern, tata letak grid, dan ilustrasi digital beresolusi tinggi. |
| **Interaktivitas** | Sidebar progress tracking, kuis mini dengan feedback dinamis, jurnal refleksi lokal, evaluasi skor SVG, dan cetak sertifikat otomatis. |
| **Kreativitas** | Sistem sertifikat digital instan menggunakan print media CSS, personalisasi nama mahasiswa, dan widget statistik interaktif. |
| **Kemudahan Penggunaan** | Alur pengguna terarah (*step-by-step navigation*), navigasi sidebar intuitif, responsif penuh, serta peringatan validasi form. |
| **Dokumentasi** | Disertai dokumen [DOCUMENTATION.md](file:///G:/My%20Drive/PENDIDIKAN%20TEKNIK%20INFORMATIKA/RAIHAN/PENGEMBANGAN%20BAHAN%20AJAR/DOCUMENTATION.md) lengkap beserta pemetaan struktur dan cara kerja modul. |
