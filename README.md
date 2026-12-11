# Website Sistem Pendaftaran Anggota Organisasi Mahasiswa

## Nama Proyek
Website Sistem Pendaftaran Anggota Organisasi Mahasiswa (ORMAWA).

## Tujuan
Menyediakan media informasi organisasi dan formulir pendaftaran anggota baru secara online agar calon anggota dapat mengenal organisasi serta mengisi data pendaftaran dengan lebih mudah.

## Fitur
- Halaman utama berisi profil organisasi.
- Informasi kegiatan dan tujuan organisasi.
- Formulir pendaftaran: nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib dan format email.
- Notifikasi ketika pendaftaran berhasil atau perlu diperbaiki.
- Navigasi mobile dan tampilan responsif untuk desktop, tablet, dan smartphone.
- Penyimpanan data demo menggunakan `localStorage` pada browser.

## Teknologi
- HTML5: struktur halaman dan elemen semantik.
- CSS3: desain, layout, animasi ringan, dan media query responsif.
- JavaScript: navigasi mobile, validasi formulir, notifikasi, dan penyimpanan lokal.

## Struktur Folder
```text
website_pendaftaran_anggota/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Cara Menjalankan
1. Unduh atau clone repository.
2. Buka folder proyek.
3. Klik dua kali `index.html`, atau gunakan ekstensi Live Server di Visual Studio Code.
4. Pastikan browser mengizinkan JavaScript dan localStorage.

## Cara Menguji
1. Buka halaman dan periksa bagian Beranda, Tentang, Kegiatan, dan Tujuan.
2. Klik menu navigasi dan pastikan setiap tautan menuju bagian yang benar.
3. Kirim formulir dalam keadaan kosong: browser harus meminta kolom wajib dilengkapi.
4. Masukkan format email tidak valid: formulir harus ditolak.
5. Isi semua kolom dengan data valid dan centang persetujuan: notifikasi berhasil muncul.
6. Periksa penyimpanan lokal browser melalui Developer Tools > Application > Local Storage dengan key `ormawaRegistrations`.
7. Uji tampilan pada lebar desktop, tablet, dan smartphone.

## Deployment ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `pendaftaran-anggota-ormawa`.
2. Unggah `index.html`, `style.css`, `script.js`, dan `README.md` ke root repository.
3. Buka **Settings > Pages** pada repository.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. Buka URL GitHub Pages yang ditampilkan pada halaman Settings > Pages.

## Catatan Pengembangan
Versi ini merupakan prototipe front-end. Data disimpan pada localStorage browser yang digunakan, bukan dikirim ke server atau database organisasi. Untuk pendaftaran operasional, integrasikan formulir dengan backend/API dan database, tambahkan pengamanan akses panitia, serta buat kebijakan privasi dan persetujuan pengolahan data.
