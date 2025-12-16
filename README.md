# E-WisataHSS

E-WisataHSS adalah aplikasi informasi wisata komprehensif yang dirancang untuk memudahkan akses informasi destinasi wisata di Kabupaten Hulu Sungai Selatan, Kalimantan Selatan. Aplikasi ini menyediakan solusi dual-platform yang terdiri dari aplikasi mobile berbasis Android dan sistem web yang dapat diakses melalui browser.

## Fitur Utama

### Aplikasi Mobile (Android)
- Informasi destinasi wisata lengkap dengan foto, deskripsi, alamat, dan biaya perkiraan
- Navigasi lokasi menggunakan geolocation
- Fitur navigasi langsung ke lokasi destinasi wisata
- Aksesibilitas mobile untuk kemudahan penggunaan saat bepergian

### Sistem Web
- Sistem manajemen admin untuk mengelola data destinasi wisata, penginapan, dan rumah makan
- Manajemen tempat wisata, penginapan, dan rumah makan
- Peta interaktif menggunakan Mapbox GL JS
- Fitur cetak dan laporan data
- Sistem login dan otentikasi

### Fitur Umum
- Database terpusat menggunakan MySQL
- API terintegrasi untuk sinkronisasi data real-time
- Pencarian dan filter destinasi wisata
- Informasi komprehensif termasuk foto, deskripsi, alamat, dan koordinat geografis

## Teknologi yang Digunakan

### Backend
- PHP
- MySQL
- Mapbox GL JS
- DataTables

### Frontend Mobile
- Ionic Framework v4
- Angular 7
- TypeScript
- Cordova

### API
- RESTful API endpoint

## Instalasi

### Persyaratan Sistem
- Web Server (Apache/Nginx)
- PHP 7.x atau lebih baru
- MySQL 5.6 atau lebih baru
- Node.js dan npm untuk pengembangan aplikasi mobile
- Android SDK dan Android Studio untuk build aplikasi Android

### Instalasi Backend (Sistem Web)
1. Clone atau salin folder `sigkdg` ke direktori web server Anda (misalnya `htdocs` untuk XAMPP)
2. Buat database baru di MySQL dengan nama `sigkdg`
3. Impor file database `sigkdg/config/sigkdg (4).sql` ke database yang telah dibuat
4. Konfigurasi koneksi database di file `sigkdg/api/config.php` dan `sigkdg/config/database.php` sesuai dengan pengaturan server Anda:
   - DB_NAME: nama database (default: sigkdg)
   - DB_USER: username database (default: root)
   - DB_PASSWORD: password database (default: kosong)
   - DB_HOST: host database (default: localhost)
5. Pastikan folder `sigkdg/img/` memiliki hak akses untuk upload file
6. Akses aplikasi web melalui browser: `http://localhost/sigkdg`

### Instalasi Frontend Mobile (Aplikasi Android)
1. Pastikan Node.js dan npm telah terinstall di sistem Anda
2. Install Ionic CLI secara global: `npm install -g ionic cordova`
3. Masuk ke folder `ewisata` dan install dependencies: `npm install`
4. Untuk menjalankan aplikasi di browser: `ionic serve`
5. Untuk build aplikasi Android: 
   - Tambahkan platform: `ionic cordova platform add android`
   - Build aplikasi: `ionic cordova build android`
   - Instal file APK hasil build ke perangkat Android

### Konfigurasi API Endpoint
- Pastikan alamat API di `ewisata/src/providers/post.provider.ts` sesuai dengan URL server Anda (default: `http://localhost/sigkdg/api/`)

## Penggunaan

### Untuk Pengguna Aplikasi Mobile (Wisatawan)
1. Unduh dan instal aplikasi E-WisataHSS di perangkat Android Anda
2. Buka aplikasi dan izinkan akses lokasi jika diminta
3. Jelajahi destinasi wisata yang tersedia di Hulu Sungai Selatan
4. Gunakan fitur pencarian untuk menemukan destinasi tertentu
5. Lihat informasi lengkap tentang destinasi wisata termasuk foto, deskripsi, alamat, dan biaya perkiraan
6. Gunakan tombol navigasi untuk membuka aplikasi peta dan menemukan rute ke destinasi
7. Akses informasi penginapan dan rumah makan terdekat

### Untuk Administrator Sistem
1. Buka browser dan akses `http://localhost/sigkdg`
2. Login dengan akun admin yang telah dibuat
3. Gunakan menu navigasi untuk mengelola data:
   - Tempat Wisata: Tambah, edit, atau hapus destinasi wisata
   - Penginapan: Kelola informasi tempat menginap
   - Rumah Makan: Kelola informasi tempat makan
   - Data Pengunjung: Lihat informasi pengunjung
   - Kontak Penting: Kelola kontak penting
   - Maps: Lihat peta semua destinasi
4. Gunakan fitur upload untuk menambahkan foto destinasi
5. Gunakan fitur cetak untuk membuat laporan data destinasi

## Fitur-fitur Penting
- Peta interaktif menampilkan lokasi semua destinasi wisata
- Informasi lengkap tentang destinasi termasuk foto dan deskripsi
- Sistem geolokasi untuk menemukan destinasi terdekat
- Fitur navigasi langsung ke lokasi destinasi
- Sistem manajemen konten yang mudah digunakan
- Responsif untuk berbagai ukuran perangkat

## Kontribusi
Jika Anda ingin berkontribusi pada pengembangan aplikasi ini, silakan fork repositori ini dan kirimkan pull request.

## Lisensi
Proyek ini dikembangkan sebagai bagian dari skripsi dan dapat digunakan sebagai referensi untuk proyek serupa.

## Pengembang
Aplikasi ini dikembangkan oleh Muhammad Ali Syahbana sebagai bagian dari skripsi di bidang Sistem Informasi Geografis (SIG) untuk Kabupaten Hulu Sungai Selatan.