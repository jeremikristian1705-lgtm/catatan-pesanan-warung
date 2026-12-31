# Catatan Pesanan Warung

Aplikasi web sederhana untuk membantu pemilik warung mencatat menu, pesanan, dan pemasukan harian. Dibuat menggunakan HTML, CSS, dan JavaScript murni tanpa framework.

## Fitur

- Tambah, ubah, dan hapus menu beserta harganya.
- Pilih menu, atur jumlah, dan hitung total pesanan otomatis.
- Lihat riwayat pesanan hari ini dan total pemasukan.
- Hapus pesanan yang salah dengan konfirmasi.
- Menyimpan data di `localStorage` browser.
- Tampilan responsif yang diutamakan untuk HP.

## Menjalankan di komputer

1. Unduh atau salin seluruh file proyek.
2. Pastikan `index.html`, `style.css`, dan `script.js` berada di folder yang sama.
3. Buka `index.html` menggunakan browser.

Tidak perlu instalasi atau server khusus.

## Menayangkan melalui GitHub Pages

1. Masuk ke akun GitHub.
2. Buat repository baru, misalnya `catatan-pesanan-warung`.
3. Unggah empat file proyek ini ke bagian utama (root) repository:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
4. Buka **Settings** pada repository.
5. Pilih **Pages** di menu samping.
6. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main` dan folder `/ (root)`, lalu tekan **Save**.
8. Tunggu proses publikasi selesai. GitHub akan menampilkan alamat situs, biasanya:
   `https://NAMA-USERNAME.github.io/catatan-pesanan-warung/`

Jika repository dibuat dengan nama khusus `NAMA-USERNAME.github.io`, alamat situsnya biasanya:
`https://NAMA-USERNAME.github.io/`

## Catatan penyimpanan data

- Data disimpan di `localStorage`, yaitu penyimpanan lokal browser pada perangkat yang digunakan.
- Data tidak otomatis tersinkron ke HP lain atau browser lain.
- Menghapus data situs/browser dapat menghapus catatan pesanan.
- Gunakan browser dan perangkat yang sama secara konsisten. Untuk data usaha penting, lakukan pencadangan secara berkala.
- Riwayat yang ditampilkan adalah pesanan dengan tanggal lokal perangkat pada hari ini.

## Data contoh

Saat pertama dibuka, aplikasi menyediakan tiga menu contoh:
- Nasi Goreng — Rp15.000
- Mie Goreng — Rp12.000
- Es Teh — Rp5.000

Menu contoh dapat diubah atau dihapus melalui bagian **Kelola Menu**.
