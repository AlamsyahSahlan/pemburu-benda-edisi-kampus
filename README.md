# 🕵️ Pemburu Benda: Edisi Kampus

**Pemburu Benda: Edisi Kampus** adalah game web berbasis kecerdasan buatan (*Artificial Intelligence Vision*) menggunakan *Application Programming Interface* (API) **Object Detection** dari **Apilogy** (*Telkom AI DAG*) yang dirancang untuk mendeteksi barang-barang kuliah secara langsung (*real-time*) melalui kamera dalam tantangan berburu benda berbatas waktu.

> 🎮 **Mainkan Langsung di Browser (Online 24 Jam):**
> **[https://pemburu-benda-edisi-kampus.vercel.app](https://pemburu-benda-edisi-kampus.vercel.app)**

- **Inovator:** Alamsyah Sahlan
- **Kategori Program:** Apilogy Use Case
- **Infrastruktur:** Cloud Edge Platform (Vercel)

---

## 📸 Tampilan Game

| Layar Mulai | Saat Bermain |
| :---: | :---: |
| <img src="docs/screenshot-start.png" alt="Layar mulai: pilih level dan jumlah ronde" width="280"> | <img src="docs/screenshot-play.png" alt="Layar bermain: target benda, pengatur waktu, skor, dan kamera" width="280"> |
| Pilih level (Mudah, Sedang, Sulit, Campur) dan jumlah ronde | Target benda, waktu 30 detik, skor, dan kamera yang memindai otomatis |

---

## ✨ Fitur Utama

- **Deteksi Benda Secara Langsung (*Real-Time*):** gambar dari kamera dikirim otomatis ke layanan *Object Detection* Apilogy sekitar setiap 1 detik tanpa perlu menekan tombol foto.
- **4 Pilihan Level:**
  - **Mudah:** 1 benda perlengkapan kuliah (contoh: botol, laptop, buku, tas).
  - **Sedang:** kombinasi 2 benda sekaligus dalam satu tampilan kamera (contoh: laptop + mouse).
  - **Sulit:** kombinasi banyak benda sekaligus dalam satu tampilan kamera.
  - **Campur:** gabungan acak dari semua level tanpa target ganda, termasuk target selingan lucu (Motor dan Kulkas).
- **Mode Foto Cadangan:** jika kamera langsung tidak didukung oleh browser atau perangkat, game otomatis menyediakan tombol **Foto Sekarang**.
- **Sistem Skor & Bonus Waktu:** setiap target yang berhasil ditemukan mendapat 100 poin ditambah bonus dari sisa detik.
- **Umpan Balik Langsung:** jika barang belum cocok, game menampilkan daftar benda yang terlihat oleh kecerdasan buatan.
- **Keamanan Kunci API:** kunci Apilogy (`APILOGY_API_KEY`) hanya disimpan di server (`server.js` dan fungsi Vercel di folder `api/`), tidak pernah dikirim ke browser pemain.
- **Dukungan HP & Kode QR:** tersedia pembuatan kode QR untuk membuka game di HP serta dukungan HTTPS lokal.

---

## 🛠️ Teknologi yang Digunakan

| Bagian | Teknologi |
| --- | --- |
| Tampilan & Logika Browser (*Frontend*) | HTML, CSS, JavaScript, *MediaDevices Camera API* |
| Server Lokal & Perantara (*Backend Proxy*) | Node.js 20.12+ (tanpa *framework* tambahan), server HTTP/HTTPS |
| Kecerdasan Buatan (*Artificial Intelligence*) | *Object Detection API* — Telkom AI DAG melalui [Apilogy](https://apilogy.id) |
| Hosting Online (*Cloud Edge Platform*) | [Vercel](https://vercel.com) (`vercel.json` + folder `api/`) |
| Pengujian Otomatis | Node.js Test Runner (`node --test`) |

---

## 📁 Struktur Proyek

```text
Pemburu-Benda-Edisi-Kampus/
├── api/
│   ├── detect.js                  # Endpoint deteksi benda untuk Vercel
│   ├── health.js                  # Endpoint cek status konfigurasi untuk Vercel
│   └── share.js                   # Endpoint berbagi tautan & QR untuk Vercel
├── docs/
│   ├── PRD.md                     # Dokumen kebutuhan produk & daftar benda
│   ├── IMPLEMENTATION.md          # Dokumen rancangan teknis per file & fungsi
│   ├── PROMPT-LENGKAP-PESERTA.md  # Paket prompt lengkap pembuatan game
│   ├── screenshot-start.png       # Tangkapan layar halaman mulai
│   ├── screenshot-play.png        # Tangkapan layar saat bermain
│   └── qr-download.png            # Gambar kode QR contoh
├── public/
│   ├── index.html                 # Halaman utama game
│   ├── style.css                  # Tata letak & desain responsif
│   ├── game.js                    # Logika ronde, kamera, waktu, skor, & deteksi
│   ├── objects.js                 # Database target benda (80 label COCO + terjemahan)
│   ├── bg.js                      # Animasi latar belakang stiker
│   ├── fit.js                     # Penyesuaian ukuran layar otomatis
│   ├── logo.png                   # Logo AI Connect
│   └── stickers/                  # Aset gambar stiker (s1.png - s9.png)
├── scripts/
│   └── make-cert.js               # Pembuat sertifikat HTTPS lokal untuk akses kamera HP
├── test/
│   ├── game-data.test.js          # Tes otomatis daftar target & terjemahan label
│   └── server.test.js             # Tes otomatis parser, keamanan key, & kontrak Vercel
├── server.js                      # Server HTTP/HTTPS lokal & proxy ke Apilogy
├── vercel.json                    # Konfigurasi deployment Vercel
├── package.json                   # Konfigurasi proyek & skrip Node.js
├── .env.example                   # Contoh konfigurasi variabel lingkungan
└── README.md                      # Panduan proyek & langkah pembuatan
```

---

## 🧭 Cara Membuat Game Ini (Langkah demi Langkah)

Berikut tahapan lengkap pembuatan **Pemburu Benda: Edisi Kampus** dari nol sampai aktif online di Vercel:

### Langkah 1 — Menyiapkan Akun & Kunci API Apilogy
1. Buat akun dan masuk di [https://apilogy.id](https://apilogy.id).
2. Cari layanan **Object Detection** (penyedia `telkom_ai_dag`), buka tab **Pricing**, lalu klik **Subscribe** pada paket gratis (*Free Plan*).
3. Buka menu **My Account → Applications → More → Details → Authentication Key → Key-Auth → Generate Key**.
4. Salin kunci yang dihasilkan (kunci ini dipakai sebagai `APILOGY_API_KEY`).

### Langkah 2 — Menyusun Rencana & Dokumen Game
1. Tentukan aturan main, daftar barang kuliah, dan sistem skor di [`docs/PRD.md`](docs/PRD.md).
2. Rancang arsitektur file, format pengiriman foto, pemetaan 80 label COCO (*Common Objects in Context*) ke bahasa Indonesia, serta alur penanganan kesalahan di [`docs/IMPLEMENTATION.md`](docs/IMPLEMENTATION.md).
3. Dokumentasikan prompt pembuatan lengkap di [`docs/PROMPT-LENGKAP-PESERTA.md`](docs/PROMPT-LENGKAP-PESERTA.md).

### Langkah 3 — Membangun Server Perantara (*Backend Proxy*)
1. Buat [`package.json`](package.json) untuk proyek Node.js versi 20.12 atau lebih baru.
2. Buat [`server.js`](server.js) yang bertugas:
   - Menyajikan file statis dari folder `public/`.
   - Menyediakan jalur `/api/health` untuk mengecek apakah `APILOGY_API_KEY` sudah terpasang (tanpa membocorkan kuncinya).
   - Menyediakan jalur `/api/detect` untuk menerima foto JPEG dari browser, meneruskannya ke *endpoint* Object Detection Apilogy dengan header `x-api-key`, lalu menyaring hasil label COCO dengan nilai keyakinan (*confidence*) tertinggi.
   - Menyediakan jalur `/api/share` untuk alamat jaringan lokal (*Local Area Network* / LAN).

### Langkah 4 — Membangun Tampilan & Logika Game (*Frontend*)
1. Buat daftar benda dan terjemahan 80 label COCO di [`public/objects.js`](public/objects.js), termasuk pengaturan 4 level (Mudah, Sedang, Sulit, Campur).
2. Rancang antarmuka layar mulai, layar bermain, layar hasil, dan layar uji kamera di [`public/index.html`](public/index.html) dan [`public/style.css`](public/style.css), ditambah hiasan latar di [`public/bg.js`](public/bg.js) dan penyesuaian layar di [`public/fit.js`](public/fit.js).
3. Tulis logika utama di [`public/game.js`](public/game.js):
   - Mengakses kamera melalui *MediaDevices Camera API*.
   - Mengambil cuplikan gambar dari kamera setiap ~1 detik dan mengirimkannya ke `/api/detect`.
   - Menjalankan penghitung waktu 30 detik per ronde, mencocokkan label hasil deteksi dengan target, menghitung skor + bonus waktu, serta menyediakan tombol cadangan **Foto Sekarang** jika kamera langsung tidak tersedia.

### Langkah 5 — Menambahkan HTTPS Lokal & Pengujian Otomatis
1. Buat [`scripts/make-cert.js`](scripts/make-cert.js) untuk membuat sertifikat HTTPS lokal agar browser HP mengizinkan akses kamera saat dijalankan lewat Wi-Fi lokal.
2. Buat tes otomatis di [`test/game-data.test.js`](test/game-data.test.js) dan [`test/server.test.js`](test/server.test.js) untuk memastikan data level, parser label, keamanan kunci API, serta jalur Vercel berjalan sesuai spesifikasi.
3. Jalankan `npm test` dan pastikan seluruh 10 tes lulus.

### Langkah 6 — Menyiapkan & Mengunggah (*Deploy*) ke Vercel
1. Buat berkas pengaturan [`vercel.json`](vercel.json) agar folder `public/` disajikan sebagai situs statis dan fungsi `/api/detect` memiliki batas waktu hingga 30 detik.
2. Buat fungsi *serverless* di folder [`api/`](api/) (`api/detect.js`, `api/health.js`, dan `api/share.js`) yang memanggil handler dari `server.js`.
3. Unggah proyek ke Vercel, lalu tambahkan variabel lingkungan (*Environment Variable*) `APILOGY_API_KEY` di pengaturan proyek Vercel.
4. Uji langsung halaman web dan fitur **Uji Kamera** di alamat live: [https://pemburu-benda-edisi-kampus.vercel.app](https://pemburu-benda-edisi-kampus.vercel.app).

---

## 🚀 Cara Menjalankan Proyek di Komputer Sendiri (*Localhost*)

### 1. Unduh Proyek dari GitHub
Pilih salah satu cara di bawah ini:

- **Cara A — Unduh file ZIP (paling mudah, tanpa perlu Git):**
  1. Klik tombol hijau **Code** di bagian atas halaman GitHub ini.
  2. Pilih **Download ZIP**.
  3. Ekstrak file ZIP hasil unduhan, lalu buka foldernya di Visual Studio Code atau terminal.
- **Cara B — Menggunakan Git:**
  ```bash
  git clone https://github.com/AlamsyahSahlan/pemburu-benda-edisi-kampus.git
  cd pemburu-benda-edisi-kampus
  ```

### 2. Atur Kunci API Apilogy
1. Pastikan **Node.js 20.12 atau lebih baru** sudah terpasang di komputer Anda.
2. Salin file `.env.example` lalu ganti nama salinannya menjadi `.env` (bisa langsung di File Explorer atau dengan perintah `copy .env.example .env` di Windows / `cp .env.example .env` di macOS & Linux).
3. Buka file `.env` lalu isi `APILOGY_API_KEY=` dengan kunci *Application Programming Interface* (API) **Object Detection** dari akun Apilogy Anda.

### 3. Jalankan Game di Localhost
Buka terminal di dalam folder proyek, lalu jalankan:
```bash
npm start
```
Buka browser lalu ketik alamat **`http://localhost:3000`**. Pilih **Uji Kamera** untuk memastikan kamera dan layanan deteksi bekerja sebelum mulai bermain.

### 4. Main dari HP lewat Wi-Fi Lokal (Opsional)
1. Jalankan perintah pembuatan sertifikat sekali saja:
   ```bash
   npm run cert
   ```
2. Jalankan ulang `npm start`.
3. Buka alamat `https://...` yang tampil di terminal dari HP yang terhubung ke Wi-Fi yang sama (atau pindai kode QR di layar game).

### 5. Menjalankan Tes Otomatis
```bash
npm test
```
Tes otomatis tidak membutuhkan kamera maupun kunci Apilogy asli.

---

## 🎨 Cara Mengedit Tampilan (*Frontend*) & Daftar Benda

Jika ingin mengubah tampilan atau isi game di komputer lokal (*localhost*), cukup edit file di dalam folder `public/`:

| File | Bagian yang Diubah |
| --- | --- |
| [`public/index.html`](public/index.html) | Teks judul, deskripsi, nama level, dan tombol |
| [`public/style.css`](public/style.css) | Warna latar belakang, warna tombol, jenis huruf, dan tata letak |
| [`public/objects.js`](public/objects.js) | Daftar barang yang harus dicari pada tiap level (memakai 80 label COCO) |
| [`public/game.js`](public/game.js) | Aturan permainan, durasi waktu per ronde, dan perhitungan skor |
| `public/logo.png` & `public/stickers/` | Gambar logo di bagian atas dan stiker hiasan latar belakang |

Setelah mengedit dan menyimpan file, cukup muat ulang (*refresh*) halaman **`http://localhost:3000`** di browser untuk langsung melihat hasilnya.


---

## 📚 Dokumentasi Lengkap

- [docs/PRD.md](docs/PRD.md) — Kebutuhan produk, aturan main, dan daftar target benda.
- [docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md) — Penjelasan teknis per file dan fungsi.
- [docs/PROMPT-LENGKAP-PESERTA.md](docs/PROMPT-LENGKAP-PESERTA.md) — Paket prompt lengkap pembuatan game.

