# CuacaKu

Website informasi cuaca sederhana menggunakan HTML, Tailwind CSS, JavaScript, dan Open-Meteo API.

## Fitur
- Mencari cuaca berdasarkan nama kota.
- Menampilkan suhu, kondisi cuaca, kelembapan, angin, dan curah hujan.
- Menampilkan prakiraan cuaca 5 hari.
- Tampilan responsif untuk laptop dan ponsel.
- Tidak membutuhkan API key.

## Teknologi
- HTML5
- Tailwind CSS melalui CDN
- JavaScript (Fetch API)
- Open-Meteo Geocoding API
- Open-Meteo Forecast API

## Cara menjalankan
1. Unduh atau clone repositori ini.
2. Buka folder proyek di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka langsung di browser.
4. Pastikan perangkat terhubung ke internet agar API dapat diakses.

## API yang digunakan
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

## Cara upload ke GitHub
1. Masuk ke https://github.com dan login.
2. Klik **New repository**.
3. Isi nama repositori: `website-cuaca`.
4. Pilih **Public**, lalu klik **Create repository**.
5. Klik **uploading an existing file**.
6. Unggah `index.html`, `script.js`, dan `README.md`.
7. Klik **Commit changes**.
8. Buka **Settings → Pages**.
9. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
10. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
11. Tunggu proses selesai. Link website akan muncul di bagian GitHub Pages.

## Catatan
Data cuaca berasal dari Open-Meteo. Ketersediaan data bergantung pada layanan API dan koneksi internet.
