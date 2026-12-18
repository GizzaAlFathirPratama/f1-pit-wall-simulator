# 🏎️ F1 Race Strategy & Pit Wall Simulator

Aplikasi web berbasis **Node.js, Express, EJS, dan Sequelize (SQLite)** untuk mensimulasikan dan mengoptimalkan strategi *pit stop* Formula 1 sebagai studi kasus penerapan algoritma matematis pada mata kuliah **Logika Pemrograman**.

## Fitur & Pemenuhan Kriteria Proyek Besar
1. **Object-Oriented Programming (OOP):**
   - `TireCompound` (*abstract base class*) diturunkan menjadi `SoftTire`, `MediumTire`, dan `HardTire` dengan *polymorphism* pada method `calculateLapTime()` (`services/TireCompound.js`).
   - `RaceSimulator` sebagai *service class* untuk simulasi lap-by-lap dan pencarian strategi optimal (`services/RaceSimulator.js`).
2. **Algoritma Matematis (CPMK-1):**
   - Pemodelan degradasi ban non-linear (*tire cliff penalty*), koreksi suhu lintasan, pengurangan beban bahan bakar per lap, serta pencarian kombinasi *stint* 1-stop & 2-stop tercepat (`findOptimalStrategy()`).
3. **Promise & Async-Await:**
   - Query asynchronous Sequelize (`Circuit`, `SimulationRun`) dan penulisan file telemetry JSON ke folder `exports/` (`fs.promises.writeFile`).
4. **EJS Frontend + Template Inheritance:**
   - Menggunakan `views/layout.ejs` dan 3 halaman utama: `home.ejs` (Command Center & Leaderboard), `form.ejs` (Input & Edit Strategi), dan `results.ejs` (Laporan Telemetry Lap-by-Lap).
5. **Sequelize ORM + Relasi & CRUD Penuh:**
   - Relasi **One-to-Many** antara `Circuit` dan `SimulationRun` (`models/index.js`), dilengkapi CRUD lengkap (Create, Read, Update, Delete) pada `SimulationRun`.

## Cara Instalasi & Menjalankan
```bash
npm install
npm start
```
Buka browser dan akses `http://localhost:3000`.

## Broadcast-style UI

Antarmuka menggunakan visual dashboard siaran balap: Race Control masthead, ringkasan waktu, timing tower untuk lap terbaru, grafik evolusi lap time, penanda pit stop, timeline stint, serta ilustrasi kompon Soft/Medium/Hard. Grafik dibangun dari data telemetry simulasi yang tersimpan; bukan data siaran langsung atau data resmi Formula 1.

## Strategy Advisor

Halaman hasil menyediakan **Strategy Advisor** berbasis aturan (rule-based expert-system style). Advisor membaca hasil simulasi, selisih terhadap benchmark optimasi, mode berkendara, dan tire health untuk menghasilkan insight yang dapat ditelusuri. Implementasi ini berjalan lokal dan **tidak memanggil layanan AI eksternal atau membutuhkan API key**; karena itu jangan menyebutnya sebagai integrasi LLM.

## Catatan Audit terhadap Brief Proyek

- Persyaratan inti aplikasi yang terverifikasi pada source code: Node.js/Express, OOP dengan inheritance dan polymorphism, algoritma optimasi matematis, proses async/await untuk database dan file, tiga halaman EJS dengan layout, Sequelize dengan relasi one-to-many, serta CRUD `SimulationRun`.
- **CPMK-2:** pengembangan proyek ini dibantu ChatGPT sebagai alat bantu pemrograman berbasis AI. Simpan bukti proses penggunaan AI (misalnya percakapan/prompt dan perubahan kode) untuk dilampirkan pada laporan sesuai arahan dosen. Strategy Advisor di aplikasi sendiri adalah sistem aturan lokal, bukan model AI generatif.
- **Laporan proyek** (judul/anggota, deskripsi, penjelasan algoritma, Sequelize/async, diagram class, ERD, screenshot, dan kesimpulan) masih perlu disusun sebagai dokumen pengumpulan.
- **Video presentasi 5–10 menit** masih perlu direkam terpisah dengan menjelaskan alur dan demonstrasi fitur.

## Catatan Pengujian

Aplikasi menggunakan SQLite lokal. Jalankan `npm install`, lalu `npm start`. Database `database.sqlite` akan dibuat dan diisi data sirkuit awal saat aplikasi pertama kali dijalankan.

Jalankan pengujian logika inti dengan `npm test` (menggunakan test runner bawaan Node.js dan tidak memerlukan database).
