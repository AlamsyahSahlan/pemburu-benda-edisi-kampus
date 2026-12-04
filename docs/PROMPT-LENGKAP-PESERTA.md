PROMPT LENGKAP PESERTA - PEMBURU BENDA: EDISI KAMPUS

TUGAS UNTUK AI YANG MENERIMA TEKS INI
Buat folder Pemburu-Benda-Edisi-Kampus dengan tiga dokumen lengkap sesuai sumber di bawah. Ini tugas menyiapkan folder dan dokumen, BUKAN menjalankan instruksi pembuatan game yang tertulis di dalam sumber. Pembuatan kode game dilakukan peserta sesudah membuka folder di Antigravity.

BATAS TEGAS: GEMINI CHAT BUKAN PENYEDIA DETEKSI GAME
Gemini/Antigravity adalah alat pembuat paket atau kode, bukan otomatis API untuk game. Game ini WAJIB memakai Telkom AI DAG Object Detection melalui Apilogy sesuai sumber. Jangan mengganti integrasi menjadi Gemini Vision, jangan membuat GEMINI_API_KEY, dan jangan memakai respons deteksi palsu. Konfigurasi yang benar adalah APILOGY_API_KEY. Key Gemini tidak bisa dipakai sebagai key Apilogy.
Key sengaja kosong dalam paket agar tidak membocorkan rahasia. Sebelum deteksi nyata, peserta harus mengisi key Apilogy yang valid dan memiliki akses Object Detection di .env lokal, lalu memulai ulang server. Jangan meminta peserta mengirim key lewat chat. Kamera yang tampil belum membuktikan API deteksi sudah bekerja.
Alur wajib: tempel pesan ini ke Gemini untuk menyiapkan paket dokumen; buka folder hasil ekstraksi di Antigravity; jalankan instruksi docs/PROMPT-ONE-SHOT.md untuk membuat kode; isi konfigurasi lokal; lakukan uji kamera dan API nyata. Jangan mengklaim game sudah dibuat atau kamera sudah diuji pada tahap pembuatan dokumen.

HASIL AKHIR WAJIB
Langsung kerjakan sekarang tanpa bertanya balik. Hasil akhirnya adalah SATU file ZIP bernama Pemburu-Benda-Edisi-Kampus.zip yang berisi folder di bawah, lalu berikan tautan atau lampiran unduhan ZIP itu di balasanmu. Jangan hanya menampilkan isi file di chat bila kamu bisa membuat ZIP. Jika alatmu tidak bisa membuat file unduhan, katakan terus terang lalu ikuti aturan 6.

STRUKTUR WAJIB
Pemburu-Benda-Edisi-Kampus/
  .env
  .gitignore
  docs/
    PRD.md
    IMPLEMENTATION.md
    PROMPT-ONE-SHOT.md

ATURAN PENYALINAN
1. Tulis isi setiap blok BEGIN_FILE sampai END_FILE ke file dengan nama yang disebutkan. Jangan masukkan baris penanda ke dalam file. Jangan meringkas, menerjemahkan, memperbaiki, atau menghapus isi sumber. Pertahankan Markdown, kode, emoji, nama, dan nilai yang ada.
2. Buat .env langsung menggunakan blok konfigurasi di bawah. API key harus tetap kosong. Jangan membuat file konfigurasi contoh terpisah. Jika .env sudah ada, jangan menimpa atau membaca key ke chat; minta nama folder baru bila tujuan sudah berisi pekerjaan lain.
3. Pertahankan 4 pilihan: Mudah, Sedang, Sulit, Campur. Motor (motorcycle) dan Kulkas (refrigerator) adalah target tunggal selingan di level 1, 2, dan 3. Campur menggabungkan lalu menghapus duplikat. Jangan mengubah data acuan: pool 10/8/12 dan Campur 26 unik. Target diacak, tidak wajib muncul pada setiap sesi pendek. Gunakan foto atau Lewati, bukan membawa benda besar ke kelas.
4. Jika berjalan di browser dengan alat pembuatan file, kemas folder menjadi ZIP dan berikan lampiran unduhan. Peserta akan mengunduh dan mengekstrak ke Downloads. Jangan mengaku menyimpan langsung ke laptop. Jika memakai agent lokal berizin, simpan folder di Downloads atau workspace yang ditunjuk peserta tanpa mengubah file lain.
5. Simpan seluruh pesan ini sebagai docs/PROMPT-LENGKAP-PESERTA.md; jangan mengarang tautan unduhan. Paket resmi dari pengajar sudah menyertakan file ini.
6. Periksa file tidak kosong, ketiga isi sesuai sumber, .env berisi key kosong, dan ZIP dapat dibuka. Jika alat tersedia, cocokkan SHA-256 sesuai aturan normalisasi di bawah. Jika tidak ada alat file/ZIP, katakan keterbatasannya dan berikan isi utuh setiap file, jangan mengklaim sudah membuat ZIP.
7. Jangan menjanjikan hasil AI identik atau bebas error tanpa pemeriksaan. Setelah kode dibuat pada tahap berikutnya, uji sintaks, parser, data target, perpindahan ronde, timer, skor, dan integrasi. Deteksi AI nyata memerlukan key valid, kamera, internet, serta layanan tersedia. Laporkan tes yang dilakukan dan yang belum dilakukan.

PENJELASAN SEDERHANA UNTUK PESERTA
PRD menjelaskan game yang kamu inginkan: fitur apa yang harus ada dan bagaimana aturan mainnya.
Implementation menjelaskan cara membuat game itu bekerja sesuai keinginanmu: bagaimana kamera, deteksi benda, waktu, dan skor dijalankan oleh program.
Prompt adalah instruksi yang kamu berikan kepada AI untuk membuat game tersebut: AI diarahkan mengikuti kebutuhan di PRD dan cara pengerjaan di implementation.

CHECKSUM SUMBER
Gunakan UTF-8 tanpa BOM, ubah CRLF menjadi LF, dan hapus newline terakhir sebelum menghitung SHA-256. Jangan mengubah spasi, emoji, atau baris kosong di bagian tengah. Checksum hanya memeriksa kesamaan dokumen, bukan membuktikan game bebas error.

docs/PRD.md : 8d7826dc443fe35444d7f2427ee2a964efae780fb4bfda53d64648e9431c21b0
docs/IMPLEMENTATION.md : b65bf35696bbeb5e24da7b71d05318f82e583a2a1f49a11fe0f79740097f032b
docs/PROMPT-ONE-SHOT.md : eeca712abc315d1d7e64c316ec6c0ae0fe97260bb45ac9faaaac5286bde1554b

BEGIN_FILE: docs/PRD.md
# PRD — Pemburu Benda: Edisi Kampus

| Item | Keterangan |
|---|---|
| Nama produk | Pemburu Benda: Edisi Kampus |
| Versi dokumen | 2.0 |
| Tanggal | 6 November 2026 |
| Pemilik | Alamsyah Sahlan |
| Status | Siap diimplementasikan |
| Repositori | https://github.com/AlamsyahSahlan/pemburu-benda |

---

## 1. Ringkasan

Pemburu Benda adalah game web berbasis kamera untuk **mahasiswa di dalam kelas**. Game memberi tantangan seperti "Cari **LAPTOP + MOUSE** dalam 30 detik!". Pemain lalu mengeluarkan barang dari tas dan mengangkatnya ke depan kamera HP atau laptop. AI **Object Detection** (Telkom AI DAG via Apilogy) mengecek gambar kamera kurang lebih setiap 1 detik. Pemain tidak perlu menekan tombol foto.

Edisi Kampus memakai **perlengkapan mahasiswa**, ditambah dua target selingan lucu: **Motor** dan **Kulkas**. Kedua selingan tersedia di Mudah, Sedang, Sulit, dan Campur. Pemain boleh menunjukkan foto dari perangkat lain atau menekan Lewati; tidak perlu membawa benda besar atau meninggalkan kelas.

## 2. Latar Belakang & Masalah

- Ice breaking di kelas sering pasif dan kurang interaktif.
- Banyak mahasiswa belum pernah melihat langsung cara memakai **API AI siap pakai** dalam aplikasi nyata.
- Dosen dan pemateri workshop butuh contoh proyek AI yang **kecil, lengkap, dan bisa dibuat dalam satu sesi**.

## 3. Tujuan

| # | Tujuan | Ukuran |
|---|---|---|
| G1 | Membuat suasana kelas aktif dan seru | ≥ 80% peserta ikut bermain minimal 1 ronde |
| G2 | Mengenalkan konsep Object Detection dan label COCO | Peserta bisa menjelaskan arti "label" dan "confidence" |
| G3 | Menunjukkan pola aman memakai API key (proxy backend) | Tidak ada API key yang terlihat di DevTools browser |
| G4 | Bisa dibuat ulang dengan AI coding agent dalam satu prompt | Prompt one-shot menghasilkan game yang langsung jalan |

### Non-tujuan
- Tidak ada login, akun, atau database server.
- Tidak menyimpan foto pemain.
- Tidak ada papan skor online (multiplayer) pada versi ini.

## 4. Pengguna (Persona)

| Persona | Kebutuhan | Kondisi |
|---|---|---|
| **Mahasiswa (pemain)** | Main cepat, seru, dan langsung paham tanpa tutorial panjang | Di kelas, memakai HP sendiri, Wi-Fi kampus atau hotspot |
| **Dosen / Pemateri** | Menyiapkan game di laptop, menampilkannya di proyektor, dan menjelaskan cara kerja AI | Laptop + proyektor, satu API key |
| **Peserta workshop** | Membuat ulang game dengan AI coding agent | Laptop dengan Node.js 20.12+ |

## 5. User Stories

| ID | Sebagai | Saya ingin | Supaya |
|---|---|---|---|
| US-01 | Mahasiswa | Melihat nama barang, emoji, dan petunjuk yang jelas | Saya langsung tahu apa yang harus dicari di tas |
| US-02 | Mahasiswa | Cukup mengangkat barang ke kamera tanpa menekan tombol | Permainan terasa cepat |
| US-03 | Mahasiswa | Melihat barang apa yang dikenali AI kalau tebakan saya salah | Saya tahu harus memperbaiki apa (jarak, sudut, cahaya) |
| US-04 | Mahasiswa | Mendapat skor, bintang, suara, dan konfeti | Saya termotivasi bermain lagi |
| US-05 | Mahasiswa | Memilih level (Mudah, Sedang, Sulit, Campur) | Saya bisa memilih tantangan sesuai kemampuan |
| US-06 | Mahasiswa | Mengganti kamera depan atau belakang | Saya bisa main sendiri atau berdua |
| US-07 | Mahasiswa | Melewati ronde yang mustahil | Permainan tidak macet |
| US-08 | Dosen | Menjalankan game di laptop dan membuka alamatnya di HP mahasiswa | Satu laptop cukup untuk satu kelas |
| US-09 | Dosen | API key tetap aman di server | Kuota tidak dicuri |
| US-10 | Mahasiswa | Tetap bisa main walau kamera langsung tidak bisa dibuka | Ada mode cadangan "Foto Sekarang" |

## 6. Ruang Lingkup Fitur (MVP)

### F1. Layar Mulai
- Judul "Pemburu Benda", maskot 🕵️, dan kalimat pembuka: "Bongkar tasmu, angkat barangnya ke depan kamera, dan biarkan AI mengecek! 🔍"
- Pilihan level (chip): 🐣 Mudah, 🦊 Sedang, 🦁 Sulit, 🎲 Campur. Default: Mudah.
- Pilihan jumlah ronde: 3, 5 (default), atau 10.
- Tombol "🚀 Mulai Berburu!". Saat ditekan, kamera dibuka lalu ronde pertama dimulai.

Sebelum timer ronde dimulai, periksa konfigurasi dan kirim satu gambar nyata untuk memastikan layanan memberi respons sah. Key kosong/ditolak atau layanan gagal harus ditampilkan sebagai error, bukan "benda tidak terdeteksi". Gemini/Antigravity adalah alat pembuat kode; deteksi game tetap Apilogy, bukan Gemini Vision.

Sediakan tombol "Uji Kamera" tanpa timer/skor: tampilkan preview gambar yang dikirim, label yang dikenali, confidence, dan durasi respons. Pengguna mode foto dapat memilih satu gambar untuk uji yang sama. Jangan menyatakan API siap hanya karena key terisi atau video tampil.

### F2. Layar Main
- HUD: 🎯 ronde ke-n/total, ⏱️ sisa detik, ⭐ skor.
- Progress bar timer yang berubah merah saat sisa waktu ≤ 10 detik, disertai bunyi tik.
- Kartu target berisi "Ayo cari…", emoji besar, NAMA BARANG (huruf kapital), dan 💡 petunjuk.
- Video kamera langsung dengan bingkai pemindai (sudut + garis laser) dan lencana "Angkat benda ke depan kamera".
- Tombol 🔄 untuk mengganti kamera, hanya muncul jika ada lebih dari satu kamera. Pilihan kamera disimpan di `localStorage`.
- Loop deteksi: ambil frame (sisi terpanjang 640 px, JPEG kualitas 0,8), kirim ke `/api/detect`, tunggu 600 ms, lalu ulangi. Hanya ada satu permintaan dalam satu waktu.
- Tunggu video benar-benar siap sebelum mengambil frame. Seluruh frame harus terlihat di preview (`object-fit: contain`), bukan dipotong oleh bingkai kamera. Jangan kirim gambar kosong.
- Saat layanan error, reset konfirmasi dan jeda timer. Error sementara dicoba ulang maksimal 3 kali dengan jeda sesuai server; setelah itu atau jika key bermasalah, tampilkan "Coba Lagi". Lewati/kembali tetap tersedia. Jangan menghentikan scan diam-diam atau memberikan kemenangan palsu.
- Konfirmasi: target harus terlihat di **2 frame berturut-turut** dengan confidence ≥ 0,5. Setelah frame pertama cocok, tampilkan "👀 Sepertinya ketemu… tahan sebentar!".
- Teks "👀 AI melihat: laptop, botol" berisi label yang diterjemahkan ke Bahasa Indonesia. Label `person` disembunyikan.
- Jika berhasil: tampilkan foto frame terakhir, konfeti, suara menang, dan pesan "🎉 Ketemu! +N".
- Jika waktu habis: suara kalah, efek getar, dan pesan "⏰ Waktu habis!".
- Tombol "Lewati ⏭️" dan "Lanjut ➜" (atau "Lihat Skor 🏆" di ronde terakhir).

### F3. Mode Cadangan "Foto Sekarang"
- Aktif jika `getUserMedia` gagal atau halaman tidak dibuka lewat HTTPS/localhost.
- Tombol "📷 Foto Sekarang" membuka kamera atau galeri bawaan HP (`<input type="file" accept="image/*" capture="environment">`).
- Foto diperkecil (sisi terpanjang 1024 px) lalu dikirim ke AI. **Timer berhenti** selama AI memeriksa.
- Satu foto cocok cukup untuk berhasil; dua frame hanya untuk kamera langsung. Batal memilih atau gagal membaca file tidak boleh membuat timer terkunci.

### F4. Layar Selesai
- 🏆, total skor, 0–3 bintang, dan pesan penyemangat:
  - 3 bintang: semua ronde berhasil, "Pemburu Hebat! 🎉"
  - 2 bintang: minimal setengah berhasil, "Bagus sekali! 👏"
  - 1 bintang: minimal satu berhasil, "Ayo coba lagi! 🙂"
  - 0 bintang: "Jangan menyerah! 💪"
- Daftar ringkasan tiap ronde: emoji, nama, dan +poin atau ❌.
- Tombol "🔁 Main Lagi" untuk kembali ke Layar Mulai.

### F5. Backend Proxy AI
- `POST /api/detect` menerima JPEG mentah (maks 8 MB), meneruskannya ke Apilogy dengan header `x-api-key`, lalu membalas daftar label yang sudah dirapikan.
- Menyajikan file statis dari `public/`.
- HTTPS lokal (opsional) agar kamera bisa dipakai di HP lewat Wi-Fi yang sama.

### F6. QR untuk HP
- Tombol `QR untuk HP` pada layar mulai menampilkan QR dan tautan HTTPS LAN server yang aktif, bukan `localhost` atau alamat contoh.
- Pilih alamat jika laptop memiliki beberapa adaptor; URL dan gambar harus selalu sesuai pilihan terbaru. Sediakan Salin Tautan, Unduh QR PNG, Coba Lagi saat gagal, dan Tutup.
- QR harus hitam-putih, tidak terpotong, berukuran jelas dengan quiet zone utuh. Error pemuatan QR tidak boleh menutup akses tautan manual atau menghalangi permainan.
- Tanpa HTTPS aktif atau alamat LAN, jangan menampilkan QR palsu. HP harus satu jaringan dengan laptop; QR tidak melewati aturan izin kamera, sertifikat, atau firewall.
- Generator QR memakai layanan gambar eksternal, bukan API deteksi. Dokumentasikan kebutuhan internet dan pengiriman URL LAN ke layanan tersebut; jangan mengirim API key atau data pemain.

## 7. Aturan Permainan & Skor

| Aturan | Nilai |
|---|---|
| Durasi per ronde | 30 detik |
| Poin jika berhasil | `100 + 10 × sisa detik` (maks 400) |
| Poin jika gagal atau dilewati | 0 |
| Confidence minimum di klien | 0,5 |
| Confidence minimum di API (`conf_thres`) | 0,45 |
| Frame konfirmasi | 2 berturut-turut |
| Jeda antar-scan | 600 ms + waktu respons API |
| Pengulangan barang | Tidak ada dalam satu permainan (acak tanpa pengembalian) |
| Level Campur | Acak dari gabungan semua level setelah deduplikasi target; Motor dan Kulkas masing-masing hanya sekali |

## 8. Database Barang (Edisi Kampus)

Database disimpan statis di `public/objects.js`. Nilai `label` **wajib** salah satu dari 80 label COCO yang dikenali API.

**Aturan isi database:** perlengkapan mahasiswa ditambah tepat dua pengecualian, `motorcycle` (Motor) dan `refrigerator` (Kulkas). Keduanya target tunggal pada level 1, 2, dan 3. Level Sulit tetap memakai kombinasi untuk target reguler. Ketersediaan dalam pool tidak berarti selalu muncul pada setiap sesi pendek. Deteksi foto selingan tetap bergantung pada AI; tidak otomatis dianggap berhasil.

> **Kenapa tidak ada pulpen, pensil, penghapus, stapler, atau charger?** Model AI (dataset COCO, 80 kelas) **tidak punya** label untuk barang-barang itu, jadi AI tidak akan pernah mengenalinya. Perlengkapan mahasiswa yang bisa dikenali hanya yang ada di tabel berikut.

### Level 1 — Mudah (barang yang hampir pasti ada di tas)

| # | Label API | Nama tampil | Emoji | Petunjuk | Catatan |
|---|---|---|---|---|---|
| 1 | `cell phone` | HP | 📱 | Yang lagi kamu pegang juga boleh 😏 | Pakai HP kedua atau HP teman |
| 2 | `laptop` | Laptop | 💻 | Buka setengah supaya layar & keyboard kelihatan | |
| 3 | `bottle` | Botol Minum | 🧴 | Tumbler, botol air mineral, atau botol teh | `also: ['cup']` karena tumbler sering terbaca *cup* |
| 4 | `book` | Buku / Binder | 📖 | Buku catatan, binder, atau modul kuliah | |
| 5 | `backpack` | Tas Ransel | 🎒 | Angkat tasmu ke depan kamera | |
| 6 | `mouse` | Mouse | 🖱️ | Mouse wireless dari tas laptop | |
| 7 | `cup` | Tumbler / Gelas | 🥤 | Tumbler, gelas, atau cup minuman | Alias `wine glass` |
| 8 | `handbag` | Tas Selempang / Tote | 👜 | Sling bag, tote bag, atau tas tangan | |
| 9 | `motorcycle` | Motor | 🏍️ | Parkirnya bukan di tas! Tunjukkan foto atau Lewati. | Selingan |
| 10 | `refrigerator` | Kulkas | 🧊 | Tasmu ada pintu dua? Tunjukkan foto atau Lewati. | Selingan |

### Level 2 — Sedang (perlengkapan yang tidak dibawa semua orang)

| # | Label API | Nama tampil | Emoji | Petunjuk | Catatan |
|---|---|---|---|---|---|
| 1 | `keyboard` | Keyboard | ⌨️ | Keyboard eksternal atau keyboard laptop | |
| 2 | `scissors` | Gunting | ✂️ | Sisa tugas maket atau kliping | |
| 3 | `umbrella` | Payung | ☂️ | Payung lipat andalan musim hujan | Lebih mudah terdeteksi jika dibuka |
| 4 | `tie` | Dasi | 👔 | Buat yang habis presentasi atau sidang | |
| 5 | `remote` | Pointer Presentasi | 🎛️ | Clicker / pointer untuk presentasi | Model membacanya sebagai *remote* |
| 6 | `suitcase` | Koper | 🧳 | Yang habis kelas langsung pulang kampung | |
| 7 | `motorcycle` | Motor | 🏍️ | Parkirnya bukan di tas! Tunjukkan foto atau Lewati. | Selingan |
| 8 | `refrigerator` | Kulkas | 🧊 | Tasmu ada pintu dua? Tunjukkan foto atau Lewati. | Selingan |

### Level 3 — Sulit (2 barang bersamaan, kecuali selingan tunggal)

| # | Label API (`all`) | Nama tampil | Emoji | Petunjuk |
|---|---|---|---|---|
| 1 | `laptop` + `mouse` | Laptop + Mouse | 💻🖱️ | Setup nugas lengkap |
| 2 | `laptop` + `cell phone` | Laptop + HP | 💻📱 | Multitasking: Zoom sambil balas grup |
| 3 | `laptop` + `book` | Laptop + Buku | 💻📖 | Belajar hybrid |
| 4 | `laptop` + `cup` | Laptop + Tumbler | 💻🥤 | Nugas ala anak kafe |
| 5 | `backpack` + `laptop` | Ransel + Laptop | 🎒💻 | Isi wajib tas mahasiswa |
| 6 | `book` + `bottle` | Buku + Botol | 📖🧴 | Siap kuliah pagi |
| 7 | `backpack` + `bottle` | Ransel + Botol | 🎒🧴 | Siap berangkat ngampus |
| 8 | `cell phone` + `book` | HP + Buku | 📱📖 | Foto catatan teman sebelum ujian |
| 9 | `book` + `scissors` | Buku + Gunting | 📖✂️ | Tugas kliping dadakan |
| 10 | `backpack` + `umbrella` | Ransel + Payung | 🎒☂️ | Siap menembus hujan ke kampus |

Tambahkan dua target tunggal, bukan `all`: Motor (`motorcycle`) dan Kulkas (`refrigerator`), dengan emoji dan petunjuk selingan yang sama seperti di atas.

Jumlah target: Mudah **10**, Sedang **8**, Sulit **12**, Campur **26 unik**. Jika meminta 10 ronde Sedang, jalankan 8 ronde dan tampilkan total aktual. Campur memakai identitas `label` untuk target tunggal atau daftar `all` yang diurutkan untuk kombinasi, agar selingan tidak berulang.

### Alias & Terjemahan
- `ALIASES = { cup: ['cup', 'wine glass'] }`
- `LABEL_ID` berisi terjemahan Bahasa Indonesia untuk ke-80 label COCO, dipakai di teks "AI melihat".

### Skema data satu target

```js
{
  label?: string,     // satu label COCO (untuk target tunggal)
  all?:   string[],   // beberapa label yang harus terlihat bersamaan (level 3 reguler)
  also?:  string[],   // label lain yang juga diterima
  name:   string,     // nama tampil (Bahasa Indonesia)
  emoji:  string,
  hint:   string,
  level:  1 | 2 | 3
}
```

## 9. Integrasi AI

| Item | Nilai |
|---|---|
| Penyedia | Telkom AI DAG — Object Detection v0.0.2 (Apilogy, Free Plan) |
| Endpoint | `POST https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects` |
| Header | `x-api-key: <APILOGY_API_KEY>`, `Accept: application/json` |
| Body | `multipart/form-data`, field `file` berisi gambar JPEG |
| Query | `conf_thres=0.45` |
| Contoh respons | `{"data":[{"laptop":{"bbox":[x1,y1,x2,y2],"conf_score":0.93}}]}` |
| Batas waktu | 20 detik |

Parser respons harus **fleksibel**: label bisa berupa key objek atau field `label/name/class/class_name/object/category`, sedangkan confidence bisa berupa `conf_score/confidence/score/conf/probability/prob`. Hanya label yang termasuk 80 label COCO yang diambil, dan confidence tertinggi per label yang disimpan.

## 10. Kebutuhan Non-Fungsional

Proyek baru harus langsung memiliki `.env` dengan `APILOGY_API_KEY` kosong; pengguna mengisinya sendiri. Jangan membuat file konfigurasi contoh terpisah dan jangan menimpa `.env` yang sudah ada. `.env` wajib diabaikan Git.

| Kategori | Kebutuhan |
|---|---|
| Keamanan | API key hanya ada di `.env` server dan tidak pernah dikirim ke browser. Path traversal dicegah. Upload dibatasi 8 MB. `.env` dan `certs/` masuk `.gitignore`. |
| Privasi | Foto tidak disimpan di disk maupun log. Frame hanya diteruskan ke API lalu dibuang. |
| Performa | Respons deteksi < 2 detik (p50). Frame diperkecil ke 640 px agar hemat kuota dan bandwidth. |
| Kompatibilitas | Chrome/Edge/Safari terbaru di Android, iOS, Windows, dan macOS. |
| Aksesibilitas | Teks besar, kontras tinggi, emoji sebagai petunjuk visual, dan menghormati `prefers-reduced-motion`. |
| Ketergantungan | **Nol dependency npm.** Hanya Node.js 20.12+ (memakai `fetch`, `FormData`, `Blob`, `process.loadEnvFile`). |
| Bahasa | Seluruh UI dan pesan error dalam Bahasa Indonesia yang santai. |

### Pesan Error

| Kondisi | Pesan |
|---|---|
| API key kosong | `APILOGY_API_KEY belum diisi di file .env` |
| 401/403 | `API key ditolak. Cek APILOGY_API_KEY dan pastikan sudah subscribe Object Detection.` |
| 429 | `Terlalu banyak foto, tunggu sebentar ya.` |
| Timeout | `AI terlalu lama menjawab, coba lagi` |
| Foto > 8 MB | `Foto terlalu besar` |

## 11. Alur Pengguna

```mermaid
flowchart TD
  A[Layar Mulai] -->|pilih level & ronde| B{Kamera bisa dibuka?}
  B -->|Ya| C[Mode Kamera Langsung]
  B -->|Tidak| D[Mode Foto Sekarang]
  C --> E[Loop: ambil frame → /api/detect]
  E -->|cocok 2x berturut| F[Ketemu! +poin]
  E -->|tidak cocok| E
  D -->|foto| G[/api/detect/]
  G -->|cocok| F
  G -->|tidak cocok| D
  C & D -->|waktu habis / lewati| H[Gagal]
  F --> I{Masih ada ronde?}
  H --> I
  I -->|Ya| C
  I -->|Tidak| J[Layar Selesai]
  J -->|Main Lagi| A
```

## 12. Metrik Keberhasilan

- Barang level Mudah terdeteksi dalam < 5 detik pada cahaya kelas normal.
- ≥ 70% ronde level Mudah berhasil diselesaikan.
- 0 kebocoran API key (cek tab Network di DevTools).
- Target penerimaan: game berjalan dengan `npm start` setelah konfigurasi. Laporkan hasil uji aktual; prompt tidak menjamin hasil AI identik atau bebas error. Deteksi nyata harus diuji dengan API key valid.

## 13. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Cahaya kelas redup atau barang terlalu jauh | Deteksi gagal | Petunjuk jarak 30–60 cm, teks "AI melihat" sebagai umpan balik |
| Kamera HP diblokir karena bukan HTTPS | Tidak bisa main | `npm run cert` + HTTPS lokal, mode Foto Sekarang |
| Kuota atau rate limit API (429) | Scan terganggu | Jeda timer, ikuti `Retry-After` (default 2 detik), maksimal 3 retry lalu tombol Coba Lagi |
| Wi-Fi kampus memblokir antarperangkat (client isolation) | HP tidak bisa membuka laptop | Pakai hotspot HP dosen |
| Satu kelas memakai satu API key | Rate limit cepat tercapai | Main bergiliran per kelompok, kurangi jumlah HP yang scan bersamaan |
| Label `person` selalu muncul | Membingungkan | Disembunyikan dari teks "AI melihat" |

## 14. Rencana Rilis

| Fase | Isi |
|---|---|
| v1.0 (sudah ada) | Edisi Rumah untuk anak |
| **v2.0 (dokumen ini)** | Edisi Kampus (level Mudah, Sedang, Sulit, Campur) |
| v2.1 (ide) | Papan skor kelas, mode tim, timer bisa diatur, suara nama barang (TTS) |

## 15. Lampiran
- Detail teknis: [IMPLEMENTATION.md](IMPLEMENTATION.md)
- Prompt satu kali generate: [PROMPT-ONE-SHOT.md](PROMPT-ONE-SHOT.md)
END_FILE: docs/PRD.md

BEGIN_FILE: docs/IMPLEMENTATION.md
# IMPLEMENTATION — Pemburu Benda: Edisi Kampus

Dokumen ini menjelaskan **cara game dibangun**, file demi file dan fungsi demi fungsi. Isinya cukup lengkap untuk membangun ulang game dari nol atau untuk mengembangkannya. Kebutuhan produk ada di [PRD.md](PRD.md).

---

## Daftar Isi
1. [Gambaran Arsitektur](#1-gambaran-arsitektur)
2. [Teknologi & Prasyarat](#2-teknologi--prasyarat)
3. [Struktur Folder](#3-struktur-folder)
4. [Konfigurasi](#4-konfigurasi)
5. [Backend — server.js](#5-backend--serverjs)
6. [Kontrak API Internal](#6-kontrak-api-internal)
7. [Database Barang — public/objects.js](#7-database-barang--publicobjectsjs)
8. [Frontend — public/index.html](#8-frontend--publicindexhtml)
9. [Logika Game — public/game.js](#9-logika-game--publicgamejs)
10. [Tampilan — public/style.css](#10-tampilan--publicstylecss)
11. [HTTPS Lokal — scripts/make-cert.js](#11-https-lokal--scriptsmake-certjs)
12. [Menjalankan di Kelas](#12-menjalankan-di-kelas)
13. [Pengujian](#13-pengujian)
14. [Keamanan & Privasi](#14-keamanan--privasi)
15. [Troubleshooting](#15-troubleshooting)
16. [Cara Mengembangkan](#16-cara-mengembangkan)
17. [Lampiran: 80 Label COCO](#17-lampiran-80-label-coco)

---

## 1. Gambaran Arsitektur

```mermaid
sequenceDiagram
  participant P as Pemain (HP/Laptop)
  participant B as Browser (game.js)
  participant S as server.js (Node)
  participant A as Apilogy Object Detection
  P->>B: Angkat barang ke kamera
  loop setiap ±1 detik
    B->>B: grabFrame() → JPEG 640px
    B->>S: POST /api/detect (image/jpeg)
    S->>A: POST detect_objects (multipart, x-api-key)
    A-->>S: {"data":[{"laptop":{"conf_score":0.93}}]}
    S->>S: extractLabels()
    S-->>B: {"labels":[{"label":"laptop","confidence":0.93}],"ms":812}
    B->>B: isMatch() + streak ≥ 2?
  end
  B-->>P: 🎉 Ketemu! +poin
```

Prinsip desain:
- **Proxy backend.** Browser tidak pernah memanggil Apilogy langsung, jadi API key tetap rahasia.
- **Tanpa framework dan tanpa dependency.** Cukup `node server.js`. Mudah dipelajari di workshop.
- **Stateless.** Server tidak menyimpan data. Semua state permainan ada di memori browser.

## 2. Teknologi & Prasyarat

| Bagian | Teknologi | Alasan |
|---|---|---|
| Runtime | Node.js **≥ 20.12** | Punya `fetch`, `FormData`, `Blob`, `AbortSignal.timeout`, dan `process.loadEnvFile` bawaan |
| Server | Modul `node:http` & `node:https` | Tanpa Express, nol dependency |
| Frontend | HTML + CSS + JavaScript vanilla | Tanpa proses build |
| Kamera | `navigator.mediaDevices.getUserMedia` | Video langsung |
| Gambar | `<canvas>` → `toBlob('image/jpeg', 0.8)` | Memperkecil ukuran sebelum upload |
| Suara | Web Audio API (`OscillatorNode`) | Tanpa file audio |
| Font | Google Fonts "Fredoka" | Tampilan ramah dan membulat |
| AI | Telkom AI DAG Object Detection v0.0.2 (model COCO 80 kelas) | Free Plan di Apilogy |
| Sertifikat | OpenSSL (ikut Git for Windows) | HTTPS lokal agar kamera bisa dibuka di HP |

## 3. Struktur Folder

```
pemburu-benda/
├── package.json            # script start & cert, engines node>=20.12
├── server.js               # HTTP/HTTPS server + proxy /api/detect
├── .env                    # konfigurasi langsung; API key kosong pada proyek baru
├── .gitignore              # node_modules/, .env, certs/, *.pem, *.log
├── README.md
├── docs/
│   ├── PRD.md
│   ├── IMPLEMENTATION.md   # dokumen ini
│   └── PROMPT-ONE-SHOT.md
├── public/                 # semua file yang dikirim ke browser
│   ├── index.html          # 3 layar: mulai, main, selesai
│   ├── style.css
│   ├── objects.js          # DATABASE barang + alias + terjemahan label
│   └── game.js             # seluruh logika game
└── scripts/
    └── make-cert.js        # membuat certs/key.pem & certs/cert.pem
```

### package.json

```json
{
  "name": "pemburu-benda",
  "version": "2.0.0",
  "private": true,
  "description": "Game mencari benda di kelas dengan Object Detection (Apilogy)",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "cert": "node scripts/make-cert.js"
  },
  "engines": { "node": ">=20.12" }
}
```

## 4. Konfigurasi

File `.env` dibaca dengan `process.loadEnvFile()` jika file tersebut ada. Buat langsung pada proyek baru dengan API key kosong. Jangan menimpa `.env` yang sudah ada dan jangan membuat file konfigurasi contoh terpisah.

Gemini/Antigravity hanya alat pembuat kode. Penyedia deteksi tetap Apilogy; jangan membuat `GEMINI_API_KEY` atau mengganti endpoint dengan Gemini Vision. Key kosong berarti deteksi belum bisa digunakan. Peserta mengisi `APILOGY_API_KEY` secara lokal dengan key yang memiliki akses Object Detection, lalu memulai ulang server. Jangan meminta key lewat chat.

| Variabel | Default | Fungsi |
|---|---|---|
| `APILOGY_API_KEY` | *(kosong)* | **Wajib.** Key dari Apilogy (My Account → Applications → Details → Key-Auth → Generate Key) |
| `OBJECT_DETECTION_URL` | `https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects` | Endpoint deteksi |
| `CONF_THRES` | `0.45` | Ambang keyakinan di sisi API. Turunkan (misalnya `0.3`) jika kelas redup |
| `PORT` | `3000` | Port HTTP |
| `HTTPS_PORT` | `3443` | Port HTTPS, hanya aktif jika `certs/` ada |
| `DEBUG` | *(kosong)* | Isi `1` untuk mencetak respons mentah API ke terminal |

`.env`:
```
APILOGY_API_KEY=
OBJECT_DETECTION_URL=https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects
CONF_THRES=0.45
PORT=3000
HTTPS_PORT=3443
DEBUG=
```

## 5. Backend — server.js

### 5.1 Konstanta

| Nama | Nilai | Keterangan |
|---|---|---|
| `MAX_UPLOAD` | `8 * 1024 * 1024` | Batas ukuran body upload |
| `COCO` | `Set` berisi 80 label | Whitelist label yang boleh diteruskan ke klien |
| `PUBLIC_DIR` | `path.join(__dirname, 'public')` | Akar file statis |
| `MIME` | `.html`, `.js`, `.css` | Content-Type. Ekstensi lain memakai `application/octet-stream` |
| `CONF_KEYS` | `conf_score, confidence, score, conf, probability, prob` | Kandidat nama field confidence |

### 5.2 Fungsi

| Fungsi | Tanggung jawab |
|---|---|
| `sendJson(res, status, body)` | Menulis header `application/json; charset=utf-8` dan body JSON |
| `readBody(req)` | Mengumpulkan chunk menjadi `Buffer`. Jika total > `MAX_UPLOAD`, reject dengan `Foto terlalu besar` dan `req.destroy()` |
| `readConf(obj)` | Mengembalikan nilai numerik pertama dari `CONF_KEYS`, atau `null` |
| `addLabel(out, label, conf)` | Menyimpan confidence **tertinggi** per label di `Map` |
| `extractLabels(node, out)` | Menelusuri respons API secara rekursif (lihat 5.3) |
| `handleDetect(req, res)` | Validasi → bangun `FormData` → `fetch` ke Apilogy → petakan error → balas label |
| `serveStatic(req, res)` | Menyajikan file dari `public/` dengan pencegahan path traversal dan `Cache-Control: no-cache` |
| `handler(req, res)` | Router: `POST /api/detect`, `GET *` ke static, metode lain ke 405. Membungkus semua error menjadi JSON 500 |
| `lanAddresses()` | Daftar IPv4 non-internal untuk dicetak saat start |

### 5.3 Algoritma `extractLabels`

Bentuk respons Apilogy bisa berbeda-beda, jadi parser dibuat toleran:

```
extractLabels(node):
  jika string  → jika termasuk COCO, tambahkan (confidence null)
  jika array   → rekursi setiap elemen
  jika objek   →
     a) jika ada field label/name/class/class_name/object/category yang termasuk COCO
        → addLabel(field, readConf(node))
     b) untuk setiap key: jika key termasuk COCO → addLabel(key, readConf(value))
        lalu rekursi ke value
```

Contoh:
```json
{"data":[{"laptop":{"bbox":[12,40,600,420],"conf_score":0.93}},{"cup":{"bbox":[...],"conf_score":0.61}}]}
```
menghasilkan `[{label:"laptop",confidence:0.93},{label:"cup",confidence:0.61}]`.

`extractLabels` diekspor (`module.exports`) supaya bisa diuji tanpa menjalankan server.

### 5.4 `handleDetect` langkah demi langkah

1. Jika `API_KEY.trim()` kosong, balas **503** `{code:'CONFIG_MISSING', error:'APILOGY_API_KEY belum diisi di file .env', retryable:false}`.
2. `buf = await readBody(req)`. Jika kosong, balas **400** `Foto kosong`.
3. `form.append('file', new Blob([buf], {type:'image/jpeg'}), 'photo.jpg')`.
4. `url.searchParams.set('conf_thres', CONF_THRES)`.
5. `fetch(url, { method:'POST', headers:{'x-api-key':API_KEY, Accept:'application/json'}, body: form, signal: AbortSignal.timeout(20000) })`.
6. Jika respons tidak OK, balas JSON `{code, error, retryable, retryAfterMs}`:
  - 401/403 upstream → HTTP **502**, `AUTH_FAILED`, `retryable:false`, pesan `API key ditolak. Cek APILOGY_API_KEY dan pastikan sudah subscribe Object Detection.`
  - 429 upstream → HTTP **429**, `RATE_LIMIT`, `retryable:true`, pesan `Terlalu banyak foto, tunggu sebentar ya.`; `retryAfterMs` mengikuti `Retry-After` yang valid (detik atau tanggal), default 2000 ms.
  - 5xx upstream → HTTP **502**, `UPSTREAM_ERROR`, `retryable:true`, jeda 2000 ms.
  - Error upstream lainnya → HTTP **502**, `UPSTREAM_REJECTED`, `retryable:false`.
  Jangan mengirim body error mentah, header autentikasi, atau key ke browser/log.
7. Jika OK, validasi JSON dan bentuk respons sebelum parsing. HTML, JSON rusak, atau struktur yang tidak didukung → **502** `INVALID_RESPONSE`, `retryable:false`, bukan `labels:[]`. Daftar deteksi kosong dalam struktur yang didukung tetap hasil sah. Balas **200** `{labels, ms, raw}` untuk respons sah.

Timeout upstream → **504** `DETECT_TIMEOUT`, gangguan jaringan → **502** `NETWORK_ERROR`; keduanya `retryable:true`, jeda 2000 ms. Error tak terduga → **500** `INTERNAL_ERROR`, `retryable:false`. Klien membaca `code` dan `retryable`, bukan mencari potongan pesan atau menganggap semua status 500 sebagai kesalahan key.

### 5.4.1 Pemeriksaan konfigurasi

`GET /api/health` ditangani sebelum rute statis. Balas **200** `{provider:'apilogy', configured:true}` jika key tidak kosong, atau **503** `{provider:'apilogy', configured:false, code:'CONFIG_MISSING', error:'APILOGY_API_KEY belum diisi di file .env', retryable:false}`. Jangan mengirim nilai key, sebagian key, atau seluruh environment. `configured:true` hanya berarti konfigurasi tersedia, bukan bukti key valid atau layanan online; uji gambar nyata tetap wajib.

### 5.5 Static server aman

```js
const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
const file = path.normalize(path.join(PUBLIC_DIR, urlPath === '/' ? 'index.html' : urlPath));
if (!file.startsWith(PUBLIC_DIR)) → 403
```
Dengan cara ini, permintaan seperti `/../.env` tidak bisa keluar dari folder `public/`.

### 5.6 Start-up

- HTTP selalu jalan di `PORT`, dan terminal mencetak `💻 Laptop: http://localhost:3000`.
- Jika `certs/key.pem` dan `certs/cert.pem` ada, HTTPS juga jalan di `HTTPS_PORT`, dan terminal mencetak `📱 HP: https://<IP-LAN>:3443` untuk setiap IP. Hanya dua jenis link ini yang dicetak.
- Jika sertifikat belum ada, terminal mencetak saran `npm run cert`.
- Blok start dibungkus `if (require.main === module)` supaya `require('./server')` di test tidak membuka port.

## 6. Kontrak API Internal

### `POST /api/detect`

| | |
|---|---|
| Request header | `Content-Type: image/jpeg` |
| Request body | Byte JPEG mentah (≤ 8 MB) |
| 200 | `{"labels":[{"label":"laptop","confidence":0.93}],"ms":812,"raw":{...}}` |
| 400 | `{"error":"Foto kosong"}` |
| 503 | `{"code":"CONFIG_MISSING","error":"APILOGY_API_KEY belum diisi di file .env","retryable":false}` |
| 502 | `AUTH_FAILED`, `UPSTREAM_ERROR`, `NETWORK_ERROR`, `INVALID_RESPONSE`, atau `UPSTREAM_REJECTED` (lihat 5.4) |
| 429 / 504 / 500 | `RATE_LIMIT` / `DETECT_TIMEOUT` / `INTERNAL_ERROR` dengan `error` dan `retryable` |

`confidence` bisa bernilai `null` jika API tidak memberi skor. Klien menganggap `null` sebagai lolos.

## 7. Database Barang — public/objects.js

File ini mengisi tiga variabel global: `window.TARGETS`, `window.ALIASES`, dan `window.LABEL_ID`. File dimuat **sebelum** `game.js`.

### 7.1 Skema

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `label` | string | salah satu dari `label`/`all` | Satu label COCO |
| `all` | string[] | salah satu dari `label`/`all` | Semua label harus terlihat **di frame yang sama** |
| `also` | string[] | tidak | Label lain yang juga dianggap benar (berlaku untuk setiap elemen yang diperiksa) |
| `name` | string | ya | Nama tampil Bahasa Indonesia |
| `emoji` | string | ya | 1–2 emoji |
| `hint` | string | ya | Petunjuk pendek dan santai |
| `level` | 1–3 | ya | 1 Mudah, 2 Sedang, 3 Sulit (kombinasi reguler; selingan tetap tunggal) |

### 7.2 Isi lengkap (Edisi Kampus)

```js
window.TARGETS = [
  // Level 1 — Mudah
  { label: 'cell phone', name: 'HP', emoji: '📱', hint: 'Yang lagi kamu pegang juga boleh 😏', level: 1 },
  { label: 'laptop', name: 'Laptop', emoji: '💻', hint: 'Buka setengah supaya layar & keyboard kelihatan', level: 1 },
  { label: 'bottle', name: 'Botol Minum', emoji: '🧴', hint: 'Tumbler, botol air mineral, atau botol teh', also: ['cup'], level: 1 },
  { label: 'book', name: 'Buku / Binder', emoji: '📖', hint: 'Buku catatan, binder, atau modul kuliah', level: 1 },
  { label: 'backpack', name: 'Tas Ransel', emoji: '🎒', hint: 'Angkat tasmu ke depan kamera', level: 1 },
  { label: 'mouse', name: 'Mouse', emoji: '🖱️', hint: 'Mouse wireless dari tas laptop', level: 1 },
  { label: 'cup', name: 'Tumbler / Gelas', emoji: '🥤', hint: 'Tumbler, gelas, atau cup minuman', level: 1 },
  { label: 'handbag', name: 'Tas Selempang / Tote', emoji: '👜', hint: 'Sling bag, tote bag, atau tas tangan', level: 1 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 1 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 1 },

  // Level 2 — Sedang
  { label: 'keyboard', name: 'Keyboard', emoji: '⌨️', hint: 'Keyboard eksternal atau keyboard laptop', level: 2 },
  { label: 'scissors', name: 'Gunting', emoji: '✂️', hint: 'Sisa tugas maket atau kliping', level: 2 },
  { label: 'umbrella', name: 'Payung', emoji: '☂️', hint: 'Payung lipat andalan musim hujan', level: 2 },
  { label: 'tie', name: 'Dasi', emoji: '👔', hint: 'Buat yang habis presentasi atau sidang', level: 2 },
  { label: 'remote', name: 'Pointer Presentasi', emoji: '🎛️', hint: 'Clicker / pointer untuk presentasi', level: 2 },
  { label: 'suitcase', name: 'Koper', emoji: '🧳', hint: 'Yang habis kelas langsung pulang kampung', level: 2 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 2 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 2 },

  // Level 3 — Sulit (dua barang sekaligus)
  { all: ['laptop', 'mouse'], name: 'Laptop + Mouse', emoji: '💻🖱️', hint: 'Setup nugas lengkap', level: 3 },
  { all: ['laptop', 'cell phone'], name: 'Laptop + HP', emoji: '💻📱', hint: 'Multitasking: Zoom sambil balas grup', level: 3 },
  { all: ['laptop', 'book'], name: 'Laptop + Buku', emoji: '💻📖', hint: 'Belajar hybrid', level: 3 },
  { all: ['laptop', 'cup'], name: 'Laptop + Tumbler', emoji: '💻🥤', hint: 'Nugas ala anak kafe', level: 3 },
  { all: ['backpack', 'laptop'], name: 'Ransel + Laptop', emoji: '🎒💻', hint: 'Isi wajib tas mahasiswa', level: 3 },
  { all: ['book', 'bottle'], name: 'Buku + Botol', emoji: '📖🧴', hint: 'Siap kuliah pagi', level: 3 },
  { all: ['backpack', 'bottle'], name: 'Ransel + Botol', emoji: '🎒🧴', hint: 'Siap berangkat ngampus', level: 3 },
  { all: ['cell phone', 'book'], name: 'HP + Buku', emoji: '📱📖', hint: 'Foto catatan teman sebelum ujian', level: 3 },
  { all: ['book', 'scissors'], name: 'Buku + Gunting', emoji: '📖✂️', hint: 'Tugas kliping dadakan', level: 3 },
  { all: ['backpack', 'umbrella'], name: 'Ransel + Payung', emoji: '🎒☂️', hint: 'Siap menembus hujan ke kampus', level: 3 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 3 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 3 }
];

window.ALIASES = { cup: ['cup', 'wine glass'] };
```

`window.LABEL_ID` berisi terjemahan untuk ke-80 label (lihat [Lampiran](#17-lampiran-80-label-coco)).

### 7.3 Kenapa barang ini dipilih

- **Perlengkapan mahasiswa dan dua selingan.** Motor (`motorcycle`) serta Kulkas (`refrigerator`) tersedia sebagai target tunggal di setiap level. Semuanya termasuk label COCO, tetapi keberhasilan deteksi tidak dijamin.
- **Mudah**: barang yang ada di hampir setiap tas mahasiswa.
- **Sedang**: perlengkapan yang hanya dibawa sebagian orang (keyboard, gunting, payung, dasi, pointer, koper). Ini memancing interaksi antarteman, misalnya "Siapa yang bawa gunting?!"
- **Sulit**: kombinasi untuk target reguler; Motor dan Kulkas menjadi pengecualian tunggal.
- **Selingan**: tunjukkan foto di perangkat lain atau gunakan Lewati; jangan membawa benda besar atau meninggalkan kelas. Foto tetap harus cocok menurut AI. Target diacak, tidak wajib muncul di setiap sesi.
- **Sengaja tidak dipakai**: buah, makanan, hewan, perabot dan kendaraan lain di luar dua pengecualian tersebut, serta `knife`.
- **Tidak bisa dipakai**: pulpen, pensil, penghapus, penggaris, stapler, charger, flashdisk, dan jam tangan. Model COCO **tidak punya** label untuk barang-barang itu.

## 8. Frontend — public/index.html

Satu halaman berisi tiga `<section class="screen">`. Hanya satu layar yang tampil dalam satu waktu (atribut `hidden`).

| ID / elemen | Fungsi |
|---|---|
| `.bg > span` ×8 | Emoji melayang dekoratif (`aria-hidden`) |
| `#screen-start` | Maskot, judul, `.choices[data-target=level]` (4 chip: 1, 2, 3, 0), `#level` hidden, `.choices.small[data-target=rounds]` (3, 5, 10), `#rounds` hidden, `#btn-start` |
| `#screen-play` | HUD (`#round-no`, `#round-total`, `#time-left`, `#score`), `#timer-bar`, kartu target (`#target-emoji`, `#target`, `#hint`), `#cam-wrap` (`#video`, `#scan` dengan 4 sudut `<i>` + `.laser`, `.badge`, `#btn-flip`), `#preview`, `#btn-photo` + `#camera` (input file), `#status`, `#seen`, `#btn-next`, `#btn-skip` |
| `#screen-end` | `.trophy`, `.title`, `#stars`, `#final-score`, `#summary` (ul), `#btn-again` |
| `#confetti` | Wadah partikel konfeti |
| Script | `objects.js` lalu `game.js` (urutannya penting) |

Atribut penting pada `<video>`: `autoplay playsinline muted`. Tanpa `playsinline`, iOS akan membuka video layar penuh.

## 9. Logika Game — public/game.js

Seluruh kode dibungkus IIFE `(() => { ... })()` supaya tidak mengotori variabel global.

### 9.1 Konstanta

| Nama | Nilai | Arti |
|---|---|---|
| `ROUND_SECONDS` | 30 | Durasi ronde |
| `SCAN_GAP_MS` | 600 | Jeda setelah setiap respons sebelum scan berikutnya |
| `MIN_CONF` | 0.5 | Confidence minimum di klien |
| `CONFIRM_FRAMES` | 2 | Jumlah frame cocok berturut-turut |

### 9.2 State

```js
const state = {
  queue: [],      // daftar target permainan ini (sudah diacak & dipotong)
  index: 0,       // ronde aktif (0-based)
  score: 0,
  timeLeft: 0,
  timer: null,    // id setInterval
  checking: false,// sedang menunggu respons AI
  done: false,    // ronde aktif sudah selesai
  results: [],    // [{target, success, points}]
  live: false,    // true = kamera langsung, false = mode foto
  stream: null,   // MediaStream
  round: 0,       // token ronde, naik setiap startRound → menghentikan scanLoop lama
  streak: 0,      // frame cocok berturut-turut
  facing: 'environment' | 'user'
};
```

### 9.3 State machine

```mermaid
stateDiagram-v2
  [*] --> Start
  Start --> Play: btn-start / startGame()
  Play --> RoundDone: isMatch×2 / waktu habis / lewati
  RoundDone --> Play: btn-next & masih ada ronde
  RoundDone --> End: btn-next & ronde terakhir
  End --> Start: btn-again
```

### 9.4 Fungsi utama

| Fungsi | Detail |
|---|---|
| `canLive()` | `isSecureContext && navigator.mediaDevices?.getUserMedia` |
| `shuffle(arr)` | Fisher–Yates, mengembalikan salinan |
| `show(screen)` | Mengatur `hidden` pada 3 section |
| `isMatch(labels, target)` | Lihat 9.5 |
| `describe(labels)` | Membuang `person`, menerjemahkan dengan `LABEL_ID`, menghapus duplikat, lalu membentuk "👀 AI melihat: …" atau "🤔 AI belum melihat benda apa pun." |
| `openStream(facing)` | `getUserMedia({video:{facingMode:{ideal:facing}, width:{ideal:1280}, height:{ideal:720}}, audio:false})` |
| `attachStream(stream, facing)` | Memasang stream ke `<video>`. Kamera depan diberi kelas `.mirror` (`transform: scaleX(-1)`) |
| `startCamera()` | Memakai `localStorage.facing` (default `environment`), lalu menampilkan `#btn-flip` jika ada ≥ 2 kamera. Mengembalikan `true/false` |
| `switchCamera()` | Menghentikan track, membuka kamera sebaliknya, dan jika gagal kembali ke kamera sebelumnya |
| `stopCamera()` | Menghentikan semua track |
| `startGame()` | Filter dengan `target.level === level` atau semua untuk Campur; deduplikasi memakai `Map` dengan key `target.all ? [...target.all].sort().join('+') : target.label`; shuffle, slice sesuai ronde, reset skor, buka kamera, mulai ronde; HUD memakai panjang queue aktual |
| `startRound()` | `round++`, reset timer/streak/UI, isi kartu target, `setInterval(tick,1000)`, lalu jika `live` jalankan `scanLoop(round)` |
| `tick()` | Mode foto: timer berhenti saat `checking`. Mengurangi `timeLeft`, `renderTimer()`, dan jika ≤ 0 memanggil `endRound(false,'⏰ Waktu habis!')` |
| `renderTimer()` | Lebar bar = `timeLeft/30*100%`. Saat ≤ 10 detik: kelas `.warn` + `sound('tick')` |
| `sound(kind)` | Nada kotak/segitiga: `win` [523,659,784,1047], `lose` [392,330,262], `tick` [880], `start` [440,660] |
| `confetti()` | 80 elemen `<i>` dengan warna dan durasi acak, dihapus setelah 3,8 detik |
| `shake()` | Memasang ulang kelas `.shake` pada `.card` (reflow lewat `offsetWidth`) |
| `endRound(success, msg)` | Idempoten (`if done return`). Poin = `100 + timeLeft*10`. Mencatat ke `results`, menampilkan efek, dan mengganti tombol Lewati menjadi Lanjut |
| `nextRound()` / `endGame()` | Bintang: 3 = semua berhasil, 2 = ≥ 50%, 1 = ≥ 1, 0. Ringkasan diisi lewat `textContent` (aman dari XSS) |
| `drawToBlob(src,w,h,maxSide)` | Skala `min(1, maxSide/max(w,h))` → canvas → JPEG 0,8 |
| `grabFrame()` | Dari `<video>`, `maxSide` 640 |
| `resizeImage(file)` | Dari file input, `maxSide` 1024 |
| `detect(blob)` | `fetch('/api/detect', {method:'POST', headers:{'Content-Type':'image/jpeg'}, body: blob})`. Jika gagal, melempar `Error` dengan `.status` |
| `scanLoop(round)` | Lihat 9.6 |
| `onPhoto(e)` | Mode cadangan: resize → preview → detect → cocok? `endRound(true)` : "😅 Belum tepat, cari lagi!" |

### 9.4.1 Kesiapan kamera dan uji sebelum bermain

- Tambahkan tombol `Uji Kamera` di layar mulai, hasil uji dengan `aria-live="polite"`, serta tombol `Coba Lagi` untuk error deteksi. Setelah tindakan pengguna, periksa `/api/health`; jika konfigurasi belum tersedia, tampilkan pesan spesifik dan jangan mulai timer atau mengirim frame.
- Setelah `video.srcObject = stream`, tunggu `video.play()` dan frame siap: `readyState >= 2`, `videoWidth > 0`, `videoHeight > 0`. Jika belum siap, tunggu `loadeddata` atau frame berikutnya dengan batas 5 detik dan bersihkan listener/timer. Jika gagal, hentikan track dan tawarkan Foto Sekarang. Jangan mengirim canvas kosong.
- `grabFrame()` harus di-`await`. Gunakan dimensi intrinsik video, bukan ukuran CSS, lalu `drawImage` dan `toBlob`. Tolak Blob null atau berukuran nol; jangan mengirim Promise, data URL, atau JSON sebagai body JPEG mentah. Efek mirror hanya pada tampilan.
- `Uji Kamera` mengambil satu frame nyata (atau satu foto pilihan pengguna), menampilkan preview frame yang benar-benar dikirim, label, confidence, dan durasi. Hasil tanpa label ditampilkan sebagai hasil kosong, bukan error koneksi dan bukan keberhasilan target. Tidak ada timer, skor, atau target palsu. Bersihkan stream saat uji selesai/dibatalkan.
- Saat Mulai, lakukan pemeriksaan konfigurasi dan satu deteksi nyata sebelum memulai timer. Dalam mode foto, gunakan foto pilihan pengguna untuk pemeriksaan ini dan jangan menghitungnya sebagai kemenangan ronde. Respons 200 sah boleh kosong; respons error menahan permainan dengan pesan yang tepat. Jangan mengandalkan hasil uji lama sebagai bukti layanan masih tersedia.
- Satu pengendali request dipakai bersama oleh uji, live scan, dan foto. Nonaktifkan aksi ganda selama request aktif. Saat berganti kamera, batalkan scan lama, invalidasi token sesi, reset streak, tunggu kamera baru siap, lalu jalankan tepat satu loop. Hentikan track saat keluar atau selesai bermain.
- Mode foto: tunggu gambar selesai didekode sebelum menggambar canvas, tangani file tak didukung, reset nilai input agar foto yang sama bisa dipilih lagi, dan pulihkan `checking` melalui `finally`. Membatalkan pemilih file tidak boleh membuat timer macet. Satu foto cocok cukup untuk berhasil; syarat dua frame hanya untuk kamera langsung.

### 9.5 Algoritma pencocokan

```js
function isMatch(labels, target) {
  const seen = (l) => labels.some((x) => x.label === l && (x.confidence == null || x.confidence >= MIN_CONF));
  const accepts = (l) => (ALIASES[l]) || [l];
  const required = target.all || [target.label];
  return required.every((req) => [...accepts(req), ...(target.also || [])].some(seen));
}
```

- Target tunggal `cup` cocok jika AI melihat `cup` **atau** `wine glass`.
- Target `bottle` dengan `also:['cup']` cocok jika AI melihat `bottle` atau `cup`.
- Target `all:['tie','laptop','remote']` cocok jika **ketiga** label muncul di respons yang sama.

### 9.6 Loop scan & anti salah lihat

```
scanLoop(round):
  selama state.round === round && !state.done:
    blob = await grabFrame()    (null jika video belum siap → tunggu 300ms lalu continue)
    checking = true
    labels = await detect(blob)
    tampilkan describe(labels)
    jika isMatch:
       streak++
       jika streak ≥ 2 → tampilkan preview, endRound(true,'🎉 Ketemu!'), berhenti
       selain itu → "👀 Sepertinya ketemu… tahan sebentar!"
    selain itu: streak = 0, "🔍 Mencari..."
    error:
       streak = 0
       tampilkan '⚠️ ' + pesan
       jeda timer, jangan hitung sebagai kegagalan mencari benda
       jika !retryable → jeda loop sampai pengguna menekan Coba Lagi
       selain itu retry maksimal 3 kali, hormati retryAfterMs (default 2000ms)
       jika retry habis → jeda loop sampai Coba Lagi
       respons sah berikutnya → lanjutkan timer dari sisa waktu, reset hitungan retry
     finally: checking = false jika token masih aktif
    tunggu SCAN_GAP_MS
```

**Token `round`** penting: saat pemain menekan Lewati lalu Lanjut, loop lama melihat `state.round` sudah berubah lalu keluar sendiri. Dengan begitu tidak ada dua loop yang berjalan paralel.

Periksa token juga setelah setiap `await`, sebelum mengubah state atau UI. Batalkan permintaan saat ronde berakhir dan jangan mulai scan baru sebelum permintaan lama selesai/dibatalkan. Uji respons terlambat agar tidak menambah skor ronde baru; error deteksi mereset streak.

`detect()` memakai AbortController dengan timeout klien 25 detik, membersihkan timeout di `finally`, dan mempertahankan `code`, `status`, `retryable`, `retryAfterMs` dari server. Abort karena navigasi/ronde selesai bukan error untuk pengguna dan tidak memicu retry. Timer live berjalan selama request normal; hanya dijeda dalam keadaan gangguan layanan. State gangguan ini harus diperiksa oleh `tick()`, terpisah dari `checking`. Coba Lagi menguji konfigurasi dan layanan sebelum melanjutkan; Lewati atau kembali ke layar mulai tetap tersedia. Jangan mengubah error menjadi `[]` atau sukses palsu.

### 9.7 Event binding

| Elemen | Event | Aksi |
|---|---|---|
| `.choices` | click (delegasi ke `.chip`) | Toggle `.active`, isi input hidden sesuai `data-target` |
| `#btn-start` | click | `sound('start'); startGame()` |
| `#btn-again` | click | `show('start')` |
| `#btn-next` | click | `nextRound()` |
| `#btn-skip` | click | `endRound(false,'⏭️ Dilewati')` |
| `#camera` | change | `onPhoto` |
| `#btn-flip` | click | `switchCamera()` |

## 10. Tampilan — public/style.css

### 10.1 Design tokens

| Token | Nilai |
|---|---|
| `--purple` | `#7b2ff7` |
| `--pink` | `#f107a3` |
| `--yellow` | `#ffd23f` |
| `--green` | `#22c55e` |
| `--blue` | `#3b82f6` |
| `--red` | `#ef4444` |
| `--ink` | `#2b2140` |
| `--muted` | `#7a6f8f` |
| `--radius` | `28px` |
| Latar | Gradien 135° ungu → pink → oranye, bergerak (`bgshift` 14 detik) |
| Font | Fredoka 400/600/700 |

### 10.2 Komponen

| Kelas | Gaya |
|---|---|
| `.card` | Lebar `min(440px,100%)`, putih, radius 28, bayangan + ring putih transparan |
| `.screen` | Animasi `popIn` |
| `.mascot` | 5rem, animasi `bob` |
| `.title span` | Teks gradien ungu → pink |
| `.choices` | Grid **4 kolom** (level). `.choices.small` 3 kolom (ronde) |
| `.chip.active` | Border ungu, latar `#f1e8ff`, bayangan bawah, naik 3px |
| `.hud .pill` | Kapsul info. `.time-pill.warn` berdenyut merah |
| `.timer #timer-bar` | Bar hijau, `.warn` merah |
| `.cam-wrap` | Latar hitam, radius 22px, area tetap dengan `aspect-ratio: 4 / 3`. `#video` mengisi area dengan `object-fit: contain` agar seluruh frame yang dikirim terlihat. `.scan i` = 4 sudut bingkai kuning, `.laser` bergerak naik-turun, `.scan.hit` hijau |
| `#video.mirror` | `transform: scaleX(-1)` |
| `.status.ok/.fail` | Hijau / merah |
| `.shake` | Animasi getar saat gagal |
| `.confetti i` | Partikel jatuh (`fall`) |
| `.summary li` / `li.miss` | Baris ringkasan; `.miss` berlatar merah muda |

### 10.3 Responsif & aksesibilitas
- `@media (max-width:380px)`: judul, target, dan chip diperkecil agar 4 chip muat.
- `@media (prefers-reduced-motion: reduce)`: semua animasi dan transisi dimatikan.
- `[hidden]{display:none!important}` agar atribut `hidden` selalu menang.

## 11. HTTPS Lokal — scripts/make-cert.js

Browser HP hanya mengizinkan `getUserMedia` di **secure context** (HTTPS atau `localhost`).

1. Cari OpenSSL: `openssl` di PATH, atau `C:\Program Files\Git\usr\bin\openssl.exe`, atau `...\mingw64\bin\openssl.exe`.
2. Kumpulkan semua IPv4 lokal, lalu bentuk SAN: `DNS:localhost,IP:127.0.0.1,IP:192.168.x.x,...`.
3. Jalankan:
   ```
   openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 825
     -keyout certs/key.pem -out certs/cert.pem
     -subj "/CN=Pemburu Benda" -addext "subjectAltName=<SAN>"
   ```
4. Ulangi `npm run cert` jika IP laptop berubah (misalnya pindah Wi-Fi).

### 11.1 QR untuk membuka game di HP

- Tambahkan `GET /api/share` sebelum rute statis. Ambil alamat IPv4 dari `os.networkInterfaces()` setiap request, buang alamat internal, loopback, unspecified, dan link-local. Jangan memakai header `Host` atau input pengguna untuk menentukan alamat QR. Hanya sertakan URL `https://<IPv4>:<HTTPS_PORT>/` jika listener HTTPS benar-benar sudah aktif; keberadaan file sertifikat saja tidak cukup. Respons: `{urls:[...], available:true}` atau `{urls:[], available:false, reason:'HTTPS_NOT_READY'}` / `reason:'NO_LAN_ADDRESS'`. Jangan sertakan key atau environment.
- Tambahkan tombol `QR untuk HP` di layar mulai. Saat dibuka, ambil ulang `/api/share`. Jika beberapa alamat tersedia (Wi-Fi, Ethernet, VPN), tampilkan pilihan alamat dan jangan menganggap alamat pertama pasti dapat dijangkau HP. Tampilkan URL terpilih sebagai tautan yang bisa disalin. QR tidak boleh berisi `localhost`, `127.0.0.1`, `0.0.0.0`, alamat contoh `192.168.x.x`, atau HTTP LAN.
- Pertahankan nol dependency npm: gunakan gambar dari `https://api.qrserver.com/v1/create-qr-code/` dengan `URL` dan `searchParams.set('data', selectedUrl)`, `size=320x320`, `format=png`, `ecc=M`, `qzone=4`, `color=000000`, `bgcolor=ffffff`. Jangan merangkai query tanpa encoding, memakai pemendek URL, atau menggambar pola QR sendiri. Permintaan hanya boleh berisi URL game, tanpa key/token/data pemain. Gunakan `referrerpolicy="no-referrer"` pada gambar.
- Nyatakan dalam README bahwa pembuat QR eksternal memerlukan internet dan menerima URL LAN terpilih. Buat request hanya ketika pengguna membuka QR. Kegagalan layanan QR tidak boleh menghalangi permainan atau penyajian tautan lokal; jangan mengklaim QR tersedia offline.
- Tampilkan gambar hitam di atas putih pada area tetap 320 x 320 CSS px, responsif `max-width:100%`, dengan quiet zone utuh. Jangan crop, memberi logo, melapiskan teks, atau menganimasikan gambar. Tampilkan status memuat sampai `load`; tangani `error` dan timeout 10 detik dengan pesan dan tombol Coba Lagi. Bersihkan timeout serta handler gambar lama saat pilihan alamat berubah/panel ditutup; token request mencegah QR lama muncul untuk alamat baru.
- Sediakan `Salin Tautan`, `Unduh QR`, dan `Tutup`. Clipboard yang ditolak menyediakan URL yang dapat dipilih manual. Unduhan menggunakan fetch gambar → Blob → object URL → download `pemburu-benda-qr.png`, lalu revoke URL. Jika CORS/jaringan menggagalkan unduhan, tampilkan pesan dan tautan untuk membuka gambar; jangan mengklaim file tersimpan. Nonaktifkan Unduh selama gambar belum siap atau gagal.
- Jika HTTPS belum aktif, jangan membuat QR HTTP sebagai pengganti; tampilkan kebutuhan `npm run cert` dan restart server. Jika tidak ada alamat LAN, minta sambungkan Wi-Fi/hotspot lalu Coba Lagi. HP dan laptop harus satu jaringan; QR tidak mengatasi firewall, client isolation, atau sertifikat yang belum dipercaya. Sertifikat self-signed mungkin perlu dipercaya lewat pengaturan perangkat; gunakan HTTPS tepercaya atau mode foto bila kamera tetap diblokir.
- Uji otomatis pemilihan alamat, HTTPS belum siap, tidak ada LAN, lebih dari satu adaptor, port bukan default, encoding URL, error/timeout gambar, perubahan pilihan ketika gambar lama masih dimuat, serta kegagalan clipboard/unduhan. Decode PNG hasil generator dengan decoder QR yang sudah teruji dan pastikan payload sama persis dengan URL terpilih. Uji scan dari HP di jaringan yang sama terpisah dari tes mock; jika belum dilakukan, laporkan **belum diuji**.

## 12. Menjalankan di Kelas

1. **Persiapan (sekali):**
   - Install Node.js 20.12+ dan Git for Windows (untuk OpenSSL).
   - Di Apilogy, subscribe **Object Detection (telkom_ai_dag)** Free Plan, lalu generate key.
  - Buka `.env` yang dibuat agent, lalu isi `APILOGY_API_KEY` sendiri; jangan membagikan key di chat.
2. **Sebelum kelas:**
   - Sambungkan laptop ke Wi-Fi kelas atau **hotspot HP** (lebih aman jika Wi-Fi kampus memblokir antarperangkat).
   - `npm run cert`, lalu `npm start`.
  - Di layar mulai, buka `QR untuk HP`, pilih alamat jaringan yang sama dengan HP, lalu tampilkan QR di proyektor atau gunakan Unduh QR. Pastikan URL di bawah gambar sesuai alamat HTTPS server; jangan gunakan localhost untuk HP.
3. **Saat bermain:**
   - Mahasiswa memindai QR, memilih **Advanced → Proceed** pada peringatan sertifikat, lalu mengizinkan kamera.
   - Agar tidak terkena rate limit, mainkan dalam **kelompok 3–5 orang per HP**.
   - Sesi seru yang disarankan:    Mudah (3 ronde) → Sedang (3 ronde) → **Sulit** sebagai penutup.
   4. **Diskusi setelah bermain:** Kenapa kombinasi dua barang lebih susah? (Semakin banyak barang, semakin kecil tiap barang di frame.) Kenapa pulpen tidak bisa dideteksi? (Tidak ada di 80 label COCO.) Kenapa `person` selalu muncul? Apa arti confidence 0,5?

## 13. Pengujian

### 13.1 Unit test parser (tanpa API key)

```js
// node -e "..."
const { extractLabels } = require('./server');
const r = extractLabels({ data: [{ laptop: { conf_score: 0.93 } }, { cup: { conf_score: 0.4 } }, { foo: {} }] });
console.log([...r]); // [['laptop',0.93],['cup',0.4]]
```

### 13.2 Uji endpoint

```powershell
curl.exe -X POST http://localhost:3000/api/detect -H "Content-Type: image/jpeg" --data-binary "@foto-laptop.jpg"
```

### 13.3 Checklist manual

| # | Skenario | Hasil yang diharapkan |
|---|---|---|
| T1 | Buka `http://localhost:3000` | Layar Mulai tampil, 4 chip level, 3 chip ronde |
| T2 | Mulai level Mudah, tunjukkan HP | Dalam < 5 detik muncul "🎉 Ketemu!", konfeti, dan skor bertambah |
| T3 | Tunjukkan barang yang salah | Teks "AI melihat: …" muncul, permainan tetap berjalan |
| T4 | Diamkan 30 detik | "⏰ Waktu habis!", efek getar, tombol Lanjut |
| T5 | Tekan Lewati | "⏭️ Dilewati", 0 poin |
| T6 | Level Sulit "Laptop + Mouse": tunjukkan hanya laptop | Tidak dihitung berhasil |
| T7 | Level Sulit "Laptop + Mouse": tunjukkan laptop + mouse | Berhasil; jika salah satu hilang, tidak berhasil |
| T8 | Level Sedang pilih 10 ronde | Hanya 8 ronde (6 reguler + 2 selingan), HUD "x/8" |
| T9 | Buka via `http://192.168.x.x:3000` di HP | Mode cadangan "📷 Foto Sekarang" |
| T10 | Buka via `https://192.168.x.x:3443` di HP | Kamera langsung + tombol 🔄 |
| T11 | `.env` tanpa key | Pesan "APILOGY_API_KEY belum diisi…" dan loop berhenti |
| T12 | Key salah | Pesan "API key ditolak…" dan loop berhenti |
| T13 | DevTools → Network | Tidak ada `x-api-key` di request browser |
| T14 | Buka `/../.env` | 403/404, isi `.env` tidak bocor |
| T15 | Selesai 5 ronde semua berhasil | 3 bintang, "Pemburu Hebat! 🎉" |
| T16 | Periksa pool setiap level | Mudah 10, Sedang 8, Sulit 12; masing-masing memuat Motor dan Kulkas sekali |
| T17 | Periksa pool Campur | 26 target unik; Motor dan Kulkas tidak berulang |
| T18 | Respons deteksi tiba setelah Lewati dan Lanjut | Tidak mengubah target, pesan, atau skor ronde baru |
| T19 | Proyek baru dan proyek dengan konfigurasi lama | `.env` baru memiliki key kosong; `.env` lama tidak ditimpa |
| T20 | Key kosong pada `/api/health` dan saat Mulai | `CONFIG_MISSING`, tidak ada upload frame, timer belum dimulai, tidak ada key dalam respons |
| T21 | Video belum siap atau `toBlob` menghasilkan null | Tidak mengirim request kosong; tunggu kesiapan atau tampilkan fallback setelah batas waktu |
| T22 | Uji Kamera dengan benda nyata | Preview sama dengan frame terkirim; respons menampilkan label, confidence, durasi; skor tidak berubah |
| T23 | Timeout, 429, lalu respons sah | Timer dijeda saat gangguan, retry terbatas menghormati jeda, streak direset, timer dilanjutkan; maksimum satu request aktif |
| T24 | HTML/JSON rusak dari upstream | `INVALID_RESPONSE`, bukan hasil tanpa benda; key ditolak menampilkan `AUTH_FAILED` |
| T25 | Mode foto: foto cocok, batal memilih, atau gagal decode | Satu foto cocok berhasil; batal/error tidak mengunci checking atau timer |
| T26 | Ganti kamera atau ronde saat request belum selesai | Respons lama tidak mengubah UI/skor/streak; hanya satu loop baru |

Otomatiskan T20, T21, T23 sampai T26 dengan stub fetch/video di `node:test` tanpa API key; mock hanya untuk tes, tidak boleh dipakai dalam jalur produksi. Uji hardware T22 serta deteksi benda nyata dilaporkan terpisah. Tanpa key valid/kamera, tulis **belum diuji**, jangan menyatakan deteksi bekerja hanya karena tes mock lolos.

## 14. Keamanan & Privasi

- API key **hanya** dibaca di server dari `.env`. `.env` masuk `.gitignore`.
- Upload dibatasi 8 MB, dan stream dihentikan jika lebih.
- Path traversal dicegah dengan `path.normalize` + `startsWith(PUBLIC_DIR)`.
- Hanya label COCO yang diteruskan ke klien (whitelist).
- Semua teks dinamis di DOM memakai `textContent`, bukan `innerHTML` dengan data pengguna atau API.
- Foto tidak ditulis ke disk. Log hanya mencetak respons API jika `DEBUG=1`, dan respons itu tidak berisi gambar.
- Sertifikat self-signed hanya untuk jaringan lokal. **Jangan** dipakai untuk hosting publik. Untuk publik, pakai hosting dengan HTTPS asli.

## 15. Troubleshooting

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tombol "Foto Sekarang" muncul, bukan video | Bukan HTTPS / izin kamera ditolak | Buka alamat `https://…:3443`, lalu izinkan kamera di pengaturan situs |
| HP tidak bisa membuka alamat laptop | Beda jaringan / client isolation / firewall | Pakai hotspot HP, izinkan Node.js di Windows Firewall (Private) |
| "API key ditolak" | Belum subscribe / key salah | Subscribe Free Plan Object Detection, generate ulang key |
| "Terlalu banyak foto" | Rate limit | Kurangi jumlah HP yang main bersamaan |
| Hasil kode meminta `GEMINI_API_KEY` | Penyedia diganti oleh AI pembuat kode | Kembalikan integrasi Apilogy sesuai dokumen; jangan sekadar mengganti nama variabel key |
| Kamera tampil tetapi scan gagal | Konfigurasi, jaringan, format gambar, atau respons API gagal | Jalankan Uji Kamera; periksa code error, preview frame, dan hasil `/api/detect` sebelum menyimpulkan benda tidak dikenali |
| Respons sah tetapi barang tidak terdeteksi | Gelap / terlalu jauh / label di luar COCO / confidence rendah | Dekatkan 30–60 cm, gunakan latar polos dan label yang didukung. Menurunkan `CONF_THRES` saja tidak mengubah `MIN_CONF=0.5` di klien; jangan meloloskan skor rendah secara diam-diam |
| Tumbler terbaca "gelas" | Model COCO | Sudah ditangani dengan `also:['cup']` |
| `process.loadEnvFile is not a function` | Node < 20.12 | Update Node.js |
| `OpenSSL tidak ditemukan` | Git for Windows belum terpasang | Install Git for Windows |
| Sertifikat ditolak setelah ganti Wi-Fi | IP berubah | `npm run cert` ulang |

## 16. Cara Mengembangkan

### Menambah barang
1. Pastikan labelnya ada di [Lampiran](#17-lampiran-80-label-coco).
2. Tambahkan objek ke `TARGETS` dengan `level` yang sesuai.
3. Untuk kombinasi, pakai `all: ['a','b']`.
4. Jika model sering tertukar, tambahkan `also: [...]` atau `ALIASES`.

### Menambah level baru
1. Tambahkan chip di `index.html`: `<button class="chip" data-value="4">🔥<span>Nama</span></button>`.
2. Sesuaikan jumlah kolom `grid-template-columns` di `.choices` (sekarang 4).
3. Isi target dengan `level: 4`. `startGame` otomatis memfilter berdasarkan angka.

### Ide fitur v2.1
- **Bonus level Sulit** (misalnya poin ×2): tambahkan field `bonus` lalu kalikan di `endRound`.
- **Papan skor kelas**: endpoint `POST /api/score` + penyimpanan JSON di memori.
- **Timer per level**: field `seconds` di target, menggantikan `ROUND_SECONDS`.
- **Gambar bounding box**: gunakan `raw` dari respons untuk menggambar kotak di canvas overlay.

## 17. Lampiran: 80 Label COCO

| Label | Indonesia | Label | Indonesia | Label | Indonesia | Label | Indonesia |
|---|---|---|---|---|---|---|---|
| person | orang | bicycle | sepeda | car | mobil | motorcycle | motor |
| airplane | pesawat | bus | bus | train | kereta | truck | truk |
| boat | perahu | traffic light | lampu lalu lintas | fire hydrant | hidran | stop sign | rambu stop |
| parking meter | meteran parkir | bench | bangku | bird | burung | cat | kucing |
| dog | anjing | horse | kuda | sheep | domba | cow | sapi |
| elephant | gajah | bear | beruang | zebra | zebra | giraffe | jerapah |
| backpack | tas ransel | umbrella | payung | handbag | tas tangan | tie | dasi |
| suitcase | koper | frisbee | frisbee | skis | ski | snowboard | snowboard |
| sports ball | bola | kite | layang-layang | baseball bat | tongkat bisbol | baseball glove | sarung tangan bisbol |
| skateboard | skateboard | surfboard | papan selancar | tennis racket | raket | bottle | botol |
| wine glass | gelas kaki | cup | gelas | fork | garpu | knife | pisau |
| spoon | sendok | bowl | mangkuk | banana | pisang | apple | apel |
| sandwich | roti isi | orange | jeruk | broccoli | brokoli | carrot | wortel |
| hot dog | hot dog | pizza | pizza | donut | donat | cake | kue |
| chair | kursi | couch | sofa | potted plant | tanaman pot | bed | kasur |
| dining table | meja | toilet | kloset | tv | TV | laptop | laptop |
| mouse | mouse | remote | remot | keyboard | keyboard | cell phone | HP |
| microwave | microwave | oven | oven | toaster | pemanggang roti | sink | wastafel |
| refrigerator | kulkas | book | buku | clock | jam | vase | vas |
| scissors | gunting | teddy bear | boneka | hair drier | pengering rambut | toothbrush | sikat gigi |
END_FILE: docs/IMPLEMENTATION.md

BEGIN_FILE: docs/PROMPT-ONE-SHOT.md
# Prompt Satu Kali Generate — Pemburu Benda: Edisi Kampus

**Cara pakai**
1. Buat folder kosong, misalnya `D:\pemburu-benda`, lalu buka folder itu di VS Code atau Antigravity.
2. Buka AI coding agent (GitHub Copilot Agent mode, Antigravity, Cursor, Claude Code, dan sejenisnya).
3. Salin **seluruh isi kotak di bawah**, tempel ke chat agent, lalu kirim. Cukup satu kali.
4. Setelah selesai: buka `.env` yang sudah dibuat, isi `APILOGY_API_KEY` sendiri, lalu jalankan `npm start` dan buka http://localhost:3000. Jangan menimpa `.env` yang sudah ada.

Jika memakai paket dokumen, buka folder hasil ekstraksi yang sudah berisi `docs`, bukan folder kosong lain. Gemini chat menyiapkan paket; agent di folder lokal membuat kode. Key Gemini bukan key Apilogy.

---

````text
Kamu adalah senior full-stack engineer. Buat SELURUH proyek berikut sampai langsung bisa
dijalankan dengan `npm start`, dalam SATU kali kerja, tanpa bertanya balik. Tulis semua file
secara lengkap (jangan pakai placeholder "..."). Seluruh teks UI dalam Bahasa Indonesia
yang santai untuk mahasiswa.

# PROYEK: "Pemburu Benda: Edisi Kampus"
Game web untuk mahasiswa di kelas. Game memberi tantangan "Cari [BARANG] dalam 30 detik!".
Pemain mengeluarkan barang dari tas lalu mengangkatnya ke kamera. AI Object Detection
(Apilogy, Telkom AI DAG, model COCO 80 kelas) mengecek frame kamera ±1 detik sekali tanpa
perlu menekan tombol.

# ATURAN TEKNIS WAJIB
- Node.js >= 20.12, TANPA framework dan TANPA dependency npm (jangan pakai express/dotenv).
  Pakai node:http, node:https, fetch, FormData, Blob, AbortSignal.timeout, dan
  process.loadEnvFile bawaan.
- Frontend: HTML + CSS + JavaScript vanilla, tanpa build step.
- API key HANYA di server (.env). Browser tidak boleh memanggil Apilogy langsung.
- Gemini/Antigravity hanya alat pembuat kode. DILARANG mengganti penyedia menjadi Gemini
  Vision atau membuat GEMINI_API_KEY. Gunakan APILOGY_API_KEY dengan akses Object Detection.
  Jangan memakai deteksi palsu; key kosong berarti AI belum bisa digunakan.

# QR UNTUK HP WAJIB BERFUNGSI
- Tambahkan GET /api/share sebelum rute statis. Baca IPv4 non-internal dari
  os.networkInterfaces() setiap request; buang loopback, unspecified, link-local.
  Jangan ambil alamat dari header Host/input pengguna. Hanya jika listener HTTPS
  benar-benar aktif, balas {urls:['https://<IPv4>:<HTTPS_PORT>/',...],available:true}.
  Jika belum aktif/tidak ada LAN: {urls:[],available:false,reason:'HTTPS_NOT_READY'}
  atau reason:'NO_LAN_ADDRESS'. Tidak ada key/environment di respons.
- Tombol QR untuk HP di layar mulai mengambil ulang /api/share. Beberapa adaptor:
  beri pilihan alamat, jangan menganggap yang pertama pasti benar. Tampilkan URL
  terpilih sebagai tautan. Dilarang memakai localhost, 127.0.0.1, 0.0.0.0,
  192.168.x.x, atau HTTP LAN sebagai payload QR.
- Nol dependency npm: gunakan https://api.qrserver.com/v1/create-qr-code/ melalui
  URL + searchParams.set('data', selectedUrl), size=320x320, format=png, ecc=M,
  qzone=4, color=000000, bgcolor=ffffff. Jangan gambar pola QR sendiri atau gunakan
  pemendek URL. Hanya URL game, tanpa key/token/data pemain. Gambar memakai
  referrerpolicy="no-referrer". Request dibuat setelah pengguna membuka panel QR.
- Area gambar tetap 320x320 CSS px, max-width:100%, hitam-putih, quiet zone utuh,
  tanpa crop/logo/animasi/teks menimpa QR. Status memuat sampai load; error atau
  timeout 10 detik menampilkan Coba Lagi dan tautan manual. Bersihkan timer/handler
  lama dan gunakan token agar pergantian alamat tidak menampilkan QR sebelumnya.
- Sediakan Salin Tautan, Unduh QR, Tutup. Jika clipboard ditolak, URL tetap bisa
  dipilih manual. Unduh dengan fetch gambar -> Blob -> object URL -> download
  pemburu-benda-qr.png lalu revoke URL. Nonaktifkan unduh sebelum gambar siap.
  Jika CORS/jaringan gagal, tampilkan pesan dan tautan membuka gambar, bukan sukses palsu.
- Tanpa HTTPS, tampilkan kebutuhan npm run cert dan restart, jangan membuat QR HTTP.
  Tanpa LAN, minta sambungkan Wi-Fi/hotspot lalu Coba Lagi. Jelaskan dalam README:
  generator QR eksternal perlu internet dan menerima URL LAN; HP harus satu jaringan;
  QR tidak mengatasi firewall/client isolation/sertifikat. Self-signed mungkin perlu
  dipercaya di pengaturan perangkat; kamera memerlukan secure context yang dipercaya.
- Tambahkan tes alamat/port non-default, HTTPS belum aktif, LAN kosong/multi-adaptor,
  encoding URL, error/timeout gambar, pergantian pilihan, clipboard/unduhan gagal.
  Decode PNG dengan decoder QR teruji: payload harus tepat sama dengan URL terpilih.
  Uji scan HP nyata dan akses game terpisah dari mock; jika belum, laporkan belum diuji.

# STRUKTUR FILE
package.json, server.js, .env, .gitignore, README.md,
public/index.html, public/style.css, public/objects.js, public/game.js,
scripts/make-cert.js

## package.json
name "pemburu-benda", version "2.0.0", private true, main "server.js",
scripts: { "start": "node server.js", "cert": "node scripts/make-cert.js" },
engines: { "node": ">=20.12" }.

## .env
Buat langsung file .env jika belum ada; jangan menimpa file yang sudah ada.
Biarkan API key kosong, jangan mengarang atau meminta key lewat chat.
APILOGY_API_KEY=
OBJECT_DETECTION_URL=https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects
CONF_THRES=0.45
PORT=3000
HTTPS_PORT=3443
DEBUG=

## .gitignore
Tulis satu pola per baris:
node_modules/
.env
certs/
*.pem
*.log

# SERVER (server.js)
1. Jika file .env ada, panggil process.loadEnvFile(path .env).
2. Konstanta: PORT (3000), HTTPS_PORT (3443), API_KEY, DETECT_URL, CONF_THRES ('0.45'),
   MAX_UPLOAD = 8 MB, COCO = Set berisi 80 label COCO (person, bicycle, car, motorcycle,
   airplane, bus, train, truck, boat, traffic light, fire hydrant, stop sign, parking meter,
   bench, bird, cat, dog, horse, sheep, cow, elephant, bear, zebra, giraffe, backpack,
   umbrella, handbag, tie, suitcase, frisbee, skis, snowboard, sports ball, kite,
   baseball bat, baseball glove, skateboard, surfboard, tennis racket, bottle, wine glass,
   cup, fork, knife, spoon, bowl, banana, apple, sandwich, orange, broccoli, carrot,
   hot dog, pizza, donut, cake, chair, couch, potted plant, bed, dining table, toilet, tv,
   laptop, mouse, remote, keyboard, cell phone, microwave, oven, toaster, sink,
   refrigerator, book, clock, vase, scissors, teddy bear, hair drier, toothbrush).
3. readBody(req): kumpulkan chunk. Jika > MAX_UPLOAD → reject Error('Foto terlalu besar')
   dan req.destroy().
4. extractLabels(node, out=new Map()) — parser rekursif yang toleran:
   - string yang termasuk COCO → out.set(label, null) jika belum ada
   - array → rekursi setiap elemen
   - objek → (a) jika field label/name/class/class_name/object/category berisi label COCO,
     simpan label itu dengan confidence dari node; (b) untuk setiap key yang termasuk COCO,
     simpan dengan confidence dari value-nya; lalu rekursi ke semua value.
   - Confidence dibaca dari field pertama yang numerik di antara conf_score, confidence,
     score, conf, probability, prob. Simpan confidence TERTINGGI per label.
   Contoh respons API: {"data":[{"laptop":{"bbox":[..],"conf_score":0.93}}]}
5. POST /api/detect:
   - API_KEY.trim() kosong → 503 {"code":"CONFIG_MISSING",
     "error":"APILOGY_API_KEY belum diisi di file .env","retryable":false}
   - body kosong → 400 {"error":"Foto kosong"}
   - Kirim multipart FormData field "file" (Blob image/jpeg, nama photo.jpg) ke DETECT_URL
     dengan query conf_thres=CONF_THRES, header x-api-key dan Accept: application/json,
     signal AbortSignal.timeout(20000).
   - Error JSON: {code,error,retryable,retryAfterMs}. Upstream 401/403 → HTTP 502
     AUTH_FAILED retryable:false, pesan cek key dan akses Object Detection. Upstream
     429 → HTTP 429 RATE_LIMIT retryable:true, hormati Retry-After (detik/tanggal;
     default 2000ms). Upstream 5xx → 502 UPSTREAM_ERROR retryable:true, jeda 2000ms.
     Error upstream lainnya → 502 UPSTREAM_REJECTED retryable:false. Jangan mengirim
     body error mentah, header autentikasi, atau key ke browser/log.
   - Validasi JSON dan struktur sebelum parsing: HTML/JSON rusak/struktur tak didukung
     → 502 INVALID_RESPONSE retryable:false, bukan labels:[]. Daftar deteksi kosong
     dalam struktur yang didukung adalah respons sah, bukan error koneksi.
   - Jika sukses: 200 {"labels":[{"label","confidence"}], "ms": durasi, "raw": data}.
   - Jika DEBUG terisi, console.log respons mentah (maks 1000 karakter).
6. GET /api/health sebelum rute statis: key tersedia → 200 {provider:'apilogy',configured:true};
  key kosong → 503 {provider:'apilogy',configured:false,code:'CONFIG_MISSING',
  error:'APILOGY_API_KEY belum diisi di file .env',retryable:false}. Jangan kirim key atau
  environment. configured:true bukan bukti key valid; harus menguji gambar nyata.
  GET lainnya: sajikan file statis dari public/ ('/' → index.html). Cegah path traversal dengan
   path.normalize + startsWith(PUBLIC_DIR) → 403. MIME .html/.js/.css (utf-8),
   Cache-Control: no-cache. Jika tidak ada → 404.
7. Metode lain → 405. Bungkus handler dengan try/catch. Timeout upstream → 504
  DETECT_TIMEOUT, gangguan jaringan → 502 NETWORK_ERROR, keduanya retryable:true,
  jeda 2000ms. Error tak terduga → 500 INTERNAL_ERROR retryable:false. Semua memakai
  JSON {code,error,retryable,retryAfterMs} dengan pesan Bahasa Indonesia.
8. Hanya jika require.main === module: listen HTTP. Jika certs/key.pem & certs/cert.pem ada,
   jalankan juga HTTPS di HTTPS_PORT. Cetak HANYA 2 jenis link:
   "💻 Laptop: http://localhost:<PORT>" dan "📱 HP: https://<IP-LAN>:<HTTPS_PORT>" (untuk
   setiap IPv4 non-internal). Jangan cetak http://<IP-LAN> maupun https://localhost.
   Jika cert tidak ada, cetak saran "npm run cert". Peringatkan jika API key kosong.
9. module.exports = { extractLabels }.

# scripts/make-cert.js
Cari openssl ('openssl', 'C:\Program Files\Git\usr\bin\openssl.exe',
'C:\Program Files\Git\mingw64\bin\openssl.exe'). Jika tidak ada, tampilkan pesan untuk
install Git for Windows lalu exit(1). Kumpulkan semua IPv4, bentuk SAN
"DNS:localhost,IP:...". Jalankan dengan execFileSync:
openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 825 -keyout certs/key.pem
-out certs/cert.pem -subj "/CN=Pemburu Benda" -addext "subjectAltName=<SAN>".
Buat folder certs/ dulu. Cetak petunjuk setelah selesai.

# DATABASE BARANG (public/objects.js) — salin persis
Perlengkapan mahasiswa ditambah tepat dua target selingan: Motor (motorcycle)
dan Kulkas (refrigerator), masing-masing ada pada level 1, 2, dan 3.
Level 3 memakai kombinasi dua barang, kecuali dua selingan ini yang tetap tunggal.
Campur mengambil gabungan tanpa duplikat target. Ketersediaan dalam pool bukan
jaminan muncul di setiap sesi pendek. Jangan menambahkan target lain.
Pemain boleh menunjukkan foto selingan dari perangkat lain atau menekan Lewati;
jangan meminta membawa motor/kulkas atau meninggalkan kelas untuk mencarinya.
(Pulpen/pensil/penghapus/charger tidak ada di label COCO, jadi tidak bisa dipakai.)
window.TARGETS = [
  { label: 'cell phone', name: 'HP', emoji: '📱', hint: 'Yang lagi kamu pegang juga boleh 😏', level: 1 },
  { label: 'laptop', name: 'Laptop', emoji: '💻', hint: 'Buka setengah supaya layar & keyboard kelihatan', level: 1 },
  { label: 'bottle', name: 'Botol Minum', emoji: '🧴', hint: 'Tumbler, botol air mineral, atau botol teh', also: ['cup'], level: 1 },
  { label: 'book', name: 'Buku / Binder', emoji: '📖', hint: 'Buku catatan, binder, atau modul kuliah', level: 1 },
  { label: 'backpack', name: 'Tas Ransel', emoji: '🎒', hint: 'Angkat tasmu ke depan kamera', level: 1 },
  { label: 'mouse', name: 'Mouse', emoji: '🖱️', hint: 'Mouse wireless dari tas laptop', level: 1 },
  { label: 'cup', name: 'Tumbler / Gelas', emoji: '🥤', hint: 'Tumbler, gelas, atau cup minuman', level: 1 },
  { label: 'handbag', name: 'Tas Selempang / Tote', emoji: '👜', hint: 'Sling bag, tote bag, atau tas tangan', level: 1 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 1 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 1 },
  { label: 'keyboard', name: 'Keyboard', emoji: '⌨️', hint: 'Keyboard eksternal atau keyboard laptop', level: 2 },
  { label: 'scissors', name: 'Gunting', emoji: '✂️', hint: 'Sisa tugas maket atau kliping', level: 2 },
  { label: 'umbrella', name: 'Payung', emoji: '☂️', hint: 'Payung lipat andalan musim hujan', level: 2 },
  { label: 'tie', name: 'Dasi', emoji: '👔', hint: 'Buat yang habis presentasi atau sidang', level: 2 },
  { label: 'remote', name: 'Pointer Presentasi', emoji: '🎛️', hint: 'Clicker / pointer untuk presentasi', level: 2 },
  { label: 'suitcase', name: 'Koper', emoji: '🧳', hint: 'Yang habis kelas langsung pulang kampung', level: 2 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 2 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 2 },
  { all: ['laptop', 'mouse'], name: 'Laptop + Mouse', emoji: '💻🖱️', hint: 'Setup nugas lengkap', level: 3 },
  { all: ['laptop', 'cell phone'], name: 'Laptop + HP', emoji: '💻📱', hint: 'Multitasking: Zoom sambil balas grup', level: 3 },
  { all: ['laptop', 'book'], name: 'Laptop + Buku', emoji: '💻📖', hint: 'Belajar hybrid', level: 3 },
  { all: ['laptop', 'cup'], name: 'Laptop + Tumbler', emoji: '💻🥤', hint: 'Nugas ala anak kafe', level: 3 },
  { all: ['backpack', 'laptop'], name: 'Ransel + Laptop', emoji: '🎒💻', hint: 'Isi wajib tas mahasiswa', level: 3 },
  { all: ['book', 'bottle'], name: 'Buku + Botol', emoji: '📖🧴', hint: 'Siap kuliah pagi', level: 3 },
  { all: ['backpack', 'bottle'], name: 'Ransel + Botol', emoji: '🎒🧴', hint: 'Siap berangkat ngampus', level: 3 },
  { all: ['cell phone', 'book'], name: 'HP + Buku', emoji: '📱📖', hint: 'Foto catatan teman sebelum ujian', level: 3 },
  { all: ['book', 'scissors'], name: 'Buku + Gunting', emoji: '📖✂️', hint: 'Tugas kliping dadakan', level: 3 },
  { all: ['backpack', 'umbrella'], name: 'Ransel + Payung', emoji: '🎒☂️', hint: 'Siap menembus hujan ke kampus', level: 3 },
  { label: 'motorcycle', name: 'Motor', emoji: '🏍️', hint: 'Parkirnya bukan di tas! Tunjukkan foto atau Lewati.', level: 3 },
  { label: 'refrigerator', name: 'Kulkas', emoji: '🧊', hint: 'Tasmu ada pintu dua? Tunjukkan foto atau Lewati.', level: 3 }
];
window.ALIASES = { cup: ['cup', 'wine glass'] };
window.LABEL_ID = terjemahan Bahasa Indonesia untuk ke-80 label COCO, contoh:
  person 'orang', cell phone 'HP', laptop 'laptop', cup 'gelas', bottle 'botol',
  book 'buku', backpack 'tas ransel', handbag 'tas tangan', remote 'remot', tie 'dasi',
  suitcase 'koper', umbrella 'payung', wine glass 'gelas kaki', dining table 'meja'
  (lengkapi semuanya).

# UI (public/index.html) — satu halaman, 3 <section class="screen">, hanya 1 yang tampil
- <html lang="id">, meta viewport (viewport-fit=cover), theme-color #7b2ff7, font Google
  "Fredoka" 400/600/700.
- Latar: 8 emoji melayang (.bg span, aria-hidden).
- #screen-start: maskot 🕵️, judul "Pemburu<br><span>Benda</span>", lead "Bongkar tasmu,
  angkat barangnya ke depan kamera, dan biarkan AI mengecek! 🔍".
  "Pilih Level": .choices[data-target=level]   berisi 4 chip button data-value:
    1 🐣 Mudah (active), 2 🦊 Sedang, 3 🦁 Sulit, 0 🎲 Campur; + input hidden #level.
  "Jumlah Ronde": .choices.small[data-target=rounds] berisi 3, 5 (active), 10; + input hidden #rounds.
  Tombol #btn-start "🚀 Mulai Berburu!", #btn-test-camera "Uji Kamera", preview hasil
  uji dan status aria-live="polite". Uji harus dapat memakai foto jika kamera gagal.
- #screen-play: HUD pill 🎯 #round-no/#round-total, pill .time-pill ⏱️ #time-left, pill ⭐ #score;
  .timer > #timer-bar; kartu target ("Ayo cari…", #target-emoji, #target, #hint);
  #cam-wrap berisi <video id="video" autoplay playsinline muted>, #scan (4 <i> sudut +
  <b class="laser">), badge "● Angkat benda ke depan kamera", tombol #btn-flip 🔄 (hidden);
  <img id="preview" hidden>; <label id="btn-photo" class="btn btn-photo" hidden>📷 Foto
  Sekarang <input id="camera" type="file" accept="image/*" capture="environment" hidden></label>;
  #status, #seen, #btn-next "Lanjut ➜" (hidden), #btn-skip "Lewati ⏭️",
  #btn-retry "Coba Lagi" (hidden), dan tombol kembali ke layar mulai.
- #screen-end: 🏆, judul, #stars, "Skor kamu", #final-score, ul#summary, #btn-again "🔁 Main Lagi".
- #confetti. Muat objects.js lalu game.js.

# GAYA (public/style.css)
Token: --purple #7b2ff7, --pink #f107a3, --yellow #ffd23f, --green #22c55e, --blue #3b82f6,
--red #ef4444, --ink #2b2140, --muted #7a6f8f, --radius 28px. [hidden]{display:none!important}.
Body: gradien 135° ungu→pink→oranye (#ff9a3c) yang bergerak pelan, kartu putih di tengah
lebar min(440px,100%), radius 28, bayangan tebal. Animasi: popIn per layar, maskot naik-turun,
judul teks gradien. .choices grid 4 kolom, .choices.small 3 kolom; .chip.active border ungu +
naik. HUD berupa pill; .time-pill.warn berdenyut merah; #timer-bar hijau, .warn merah.
Kamera: area tetap aspect-ratio 4/3, #video memenuhi area dengan object-fit contain agar
seluruh frame terkirim terlihat, radius 22; sudut .scan kuning, garis .laser
kuning bergerak naik-turun; .scan.hit hijau; #video.mirror scaleX(-1). Tombol besar membulat
dengan bayangan bawah (gaya 3D). .status.ok hijau (bounce), .fail merah. .shake untuk getar.
Konfeti jatuh (keyframes fall). Ringkasan list hijau/merah. @media (max-width:380px) perkecil
font. @media (prefers-reduced-motion) matikan animasi. Harus rapi dan responsif di HP.

# LOGIKA (public/game.js) — IIFE, tanpa global baru
Konstanta: ROUND_SECONDS 30, SCAN_GAP_MS 600, MIN_CONF 0.5, CONFIRM_FRAMES 2.
state: queue, index, score, timeLeft, timer, checking, done, results, live, stream,
round (token), streak, facing.
- Tambahkan state gangguan layanan untuk menjeda timer, penghitung retry, serta token
  sesi kamera/uji. Satu pengendali request untuk semua mode; jangan ada upload paralel.
- canLive(): isSecureContext && getUserMedia tersedia.
- startCamera(): facingMode ideal dari localStorage 'facing' (default 'environment'),
  1280x720 ideal, audio false. Tampilkan #btn-flip jika ada >= 2 videoinput. Kamera depan
  diberi kelas .mirror. switchCamera() menukar kamera; jika gagal, kembali ke kamera lama.
  Setelah srcObject dipasang, await video.play(), tunggu readyState>=2 dan videoWidth/
  videoHeight>0 melalui loadeddata/frame berikutnya, maksimal 5 detik; bersihkan listener
  dan timer. Jika gagal, stop track dan tawarkan Foto Sekarang. Saat ganti kamera, abort
  request lama, invalidasi token sesi, reset streak, lalu mulai satu loop setelah siap.
- Uji Kamera: periksa /api/health lalu kirim satu frame nyata atau foto pilihan pengguna.
  Tampilkan preview gambar yang dikirim, label, confidence, durasi; tanpa skor/timer.
  Hasil kosong sah bukan sukses target. Stop track setelah uji selesai/dibatalkan.
- startGame(): pool = level==0 ? semua : filter level; deduplikasi dengan Map,
  key = target.all ? [...target.all].sort().join('+') : target.label;
  shuffle Fisher–Yates; slice(rounds); HUD memakai panjang queue aktual;
  periksa /api/health, live = await startCamera(); sebelum startRound, lakukan satu
  deteksi nyata. Mode foto memakai foto pilihan pengguna untuk uji ini, bukan kemenangan.
  Hanya respons 200 sah (boleh kosong) yang memulai timer; error menahan permainan.
  Nonaktifkan aksi mulai/uji ganda selama request aktif. Tampilkan layar main; startRound().
- startRound(): round++, timeLeft=30, done=false, streak=0, isi kartu target (nama
  UPPERCASE, '💡 '+hint), sembunyikan cam-wrap jika !live, tampilkan #btn-photo jika !live,
  setInterval(tick,1000); jika live → scanLoop(round).
- tick(): jika done, gangguan layanan, atau (checking && !live), jangan kurangi. Saat <= 10 detik: kelas warn
  + bunyi tik. Saat 0 → endRound(false,'⏰ Waktu habis!').
- isMatch(labels,target): seen(l) = ada label l dengan confidence null atau >= MIN_CONF;
  accepts(l) = ALIASES[l] || [l]; required = target.all || [target.label];
  return required.every(req => [...accepts(req), ...(target.also||[])].some(seen)).
- describe(labels): buang 'person', terjemahkan dengan LABEL_ID, hapus duplikat →
  '👀 AI melihat: a, b' atau '🤔 AI belum melihat benda apa pun.'
- grabFrame(): async, video siap → canvas memakai videoWidth/videoHeight, sisi terpanjang
  640 → JPEG 0.8 Blob. Mirror hanya di tampilan. Await toBlob; tolak null/size=0.
  Jika belum siap, tunggu 300ms lalu continue; jangan mengirim frame kosong/Promise/data URL.
- detect(blob): POST /api/detect Content-Type image/jpeg; jika !ok lempar Error(data.error)
  dengan .status, .code, .retryable, .retryAfterMs. Timeout klien 25 detik menggunakan
  AbortController; bersihkan timer di finally. Abort saat pindah ronde bukan error/retry.
- scanLoop(round): selama state.round===round && !done: await frame → checking=true → detect →
  tampilkan describe → jika cocok: streak++; jika streak>=2 → preview foto, .scan.hit,
  endRound(true,'🎉 Ketemu!'); jika belum → '👀 Sepertinya ketemu… tahan sebentar!';
  jika tidak cocok → streak=0, '🔍 Mencari...'. Jika error: streak=0, tampilkan pesan,
  jeda timer. retryable:true → maksimal 3 retry, hormati retryAfterMs (default 2000ms).
  Error permanen/retry habis → jeda loop dengan tombol Coba Lagi; Lewati/kembali tersedia.
  Respons sah berikutnya mereset retry dan melanjutkan sisa waktu. Coba Lagi memeriksa
  konfigurasi dan layanan lagi. Jangan ubah error jadi [] atau kemenangan palsu.
  Periksa token ronde/sesi setelah setiap await sebelum mengubah UI/state; finally
  checking=false hanya untuk token aktif. Tunggu SCAN_GAP_MS.
- Mode cadangan onPhoto: resize file ke 1024 px, tampilkan preview, detect, cocok →
  endRound(true) atau '😅 Belum tepat, cari lagi!'. Timer berhenti selama checking.
  Satu foto cocok cukup, jangan menunggu dua frame. Tunggu decode, tangani file tidak
  didukung, reset input agar foto sama bisa dipilih lagi, pulihkan checking di finally.
  Batal memilih tidak boleh mengunci timer. Error layanan mengikuti aturan retry di atas.
- endRound(success,msg): idempoten. Poin = 100 + timeLeft*10. Simpan ke results. Berhasil:
  suara menang + konfeti. Gagal: suara kalah + shake. Sembunyikan Lewati, tampilkan Lanjut
  ('Lihat Skor 🏆' di ronde terakhir).
- endGame(): stopCamera, bintang 3 (semua berhasil) / 2 (>=50%) / 1 (>=1) / 0 dengan pesan
  'Pemburu Hebat! 🎉' / 'Bagus sekali! 👏' / 'Ayo coba lagi! 🙂' / 'Jangan menyerah! 💪';
  judul 'Hebat!' jika >= 2 bintang, selain itu 'Selesai!'; ringkasan per ronde (emoji, nama,
  +poin atau ❌) diisi lewat textContent (anti-XSS).
- sound(kind) dengan Web Audio: win [523,659,784,1047] square, lose [392,330,262]
  triangle, tick [880] pendek & pelan, start [440,660]. Bungkus try/catch.
- confetti(): 80 partikel warna-warni, hapus setelah 3,8 detik.
- Event: chip (delegasi) → set .active + input hidden; btn-start (bunyi start), btn-again,
  btn-next, btn-skip ('⏭️ Dilewati'), #camera change, btn-flip.

# README.md
Judul, deskripsi Edisi Kampus, fitur, tabel teknologi, struktur folder, langkah ambil API
key Apilogy (subscribe Object Detection telkom_ai_dag Free Plan → My Account → Applications
→ Details → Key-Auth → Generate Key), isi .env, `npm start`, main dari HP (`npm run cert`,
buka https://IP:3443, Advanced → Proceed, izinkan kamera), aturan main, tabel level
(Mudah, Sedang, Sulit, Campur), tabel variabel .env, dan troubleshooting singkat.

# SELESAI JIKA
- Jalankan pemeriksaan sintaks dan uji parser, pencocokan, skor, timer, dan pergantian
  ronde. Respons AI dari ronde lama tidak boleh mengubah ronde baru; periksa token
  setelah setiap await, batalkan permintaan saat selesai, dan jangan scan paralel.
- Uji pool: Mudah 10, Sedang 8, Sulit 12, Campur 26 target unik. Motor dan Kulkas
  masing-masing ada pada ketiga level dan hanya sekali dalam pool Campur.
- File .env tersedia dengan API key kosong pada proyek baru; .gitignore melindunginya.
- `npm start` jalan tanpa error dan http://localhost:3000 menampilkan Layar Mulai dengan
  4 chip level.
- `node -e "console.log([...require('./server').extractLabels({data:[{laptop:{conf_score:0.9}}]})])"`
  mencetak [ [ 'laptop', 0.9 ] ].
- Tidak ada API key di kode frontend.
- Buat tes node:test dengan stub fetch/video: health tanpa key tidak mengirim frame atau
  memulai timer; video belum siap/null Blob tidak diupload; 401/403, 429, timeout,
  JSON rusak dibedakan dari hasil kosong; retry terbatas, timer pulih, tidak ada request
  paralel; pergantian kamera mengabaikan respons lama; foto cocok cukup sekali dan
  batal/decode gagal tidak mengunci checking. Mock hanya untuk tes, bukan produksi.
- Uji Kamera nyata memakai key valid: preview frame sesuai kiriman, label/confidence/
  durasi terlihat, dan dua frame cocok menyelesaikan ronde live. Laporkan terpisah dari
  tes mock. Jika kamera/key tidak tersedia, tandai belum diuji, bukan dianggap lulus.
Setelah selesai, jalankan perintah verifikasi di atas, lalu tampilkan ringkasan file yang dibuat.
Laporkan hasil uji yang benar-benar dijalankan. Jangan menjanjikan bebas error;
pengujian AI nyata memerlukan key valid, layanan tersedia, internet, dan kamera.
````
END_FILE: docs/PROMPT-ONE-SHOT.md

BEGIN_FILE: .env
APILOGY_API_KEY=
OBJECT_DETECTION_URL=https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects
CONF_THRES=0.45
PORT=3000
HTTPS_PORT=3443
DEBUG=
END_FILE: .env

BEGIN_FILE: .gitignore
node_modules/
.env
certs/
*.pem
*.log
END_FILE: .gitignore

SELESAIKAN TUGAS
Sekarang buat file sesuai blok di atas dan periksa hasilnya. Tampilkan struktur serta tautan ZIP yang nyata atau lokasi folder yang benar-benar dibuat. Jangan jalankan prompt kode di dalam PROMPT-ONE-SHOT.md pada tahap penyiapan dokumen ini.

LANGKAH PESERTA SETELAH MENDAPAT FOLDER
Ekstrak ZIP. Buka folder proyek di Antigravity. Kirim: "Baca PRD.md, IMPLEMENTATION.md, dan PROMPT-ONE-SHOT.md di folder docs, lalu buat game sesuai ketiganya sampai bisa dijalankan. Lengkapi kode dan uji hasilnya. API key akan saya isi sendiri di .env."
