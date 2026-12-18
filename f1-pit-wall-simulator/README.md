# 🏎️ F1 Race Strategy & Pit Wall Simulator


## 👨‍💻 Development Team

**Project:** F1 Race Strategy & Pit Wall Simulator

**Course:** Logika Pemrograman

**Team Members:**

| No. | Name | Student ID |
|---|---|---|
| 1 | Zahra Aqliya Arrazi |2610312013 |
| 2 | Meyla Sonya Putri |2610312022 |
| 3 | Gizza AlFathir Pratama|2610312029|


## **A Formula 1-inspired Race Strategy Simulation and Optimization System**

Aplikasi berbasis web untuk menyimulasikan strategi balapan Formula 1, menganalisis degradasi ban, menghitung estimasi waktu lap, serta membandingkan strategi pit stop untuk mendapatkan hasil balapan yang optimal.

Dibangun menggunakan JavaScript, Node.js, Express.js, EJS, dan SQLite dengan pendekatan Object-Oriented Programming (OOP) dan algoritma optimasi matematis.

---

## 🏁 Project Overview

F1 Race Strategy & Pit Wall Simulator merupakan aplikasi simulasi strategi balapan yang mengadaptasi konsep kerja pit wall dalam Formula 1.

Dalam balapan Formula 1, pemilihan kompon ban, pengelolaan umur ban, temperatur lintasan, dan waktu pit stop merupakan faktor penting yang memengaruhi performa keseluruhan.

Aplikasi ini memungkinkan pengguna untuk:
- Membuat simulasi balapan berdasarkan konfigurasi tertentu.
- Memilih strategi penggunaan ban Soft, Medium, dan Hard.
- Menghitung estimasi waktu setiap lap.
- Menganalisis degradasi dan kesehatan ban.
- Membandingkan strategi pengguna dengan benchmark optimasi.
- Melihat hasil simulasi melalui dashboard bergaya F1 broadcast.

## ✨ Key Features

### 1. Race Simulation
- Simulasi balapan berdasarkan jumlah lap.
- Konfigurasi strategi penggunaan ban.
- Perhitungan estimasi waktu lap.
- Perhitungan penalti pit stop.
- Pengaturan gaya berkendara.

### 2. Tire Management System

Mendukung tiga jenis kompon ban:

| Compound | Karakteristik |
|---|---|
| 🔴 Soft | Fokus pada kecepatan, dengan degradasi lebih tinggi |
| 🟡 Medium | Keseimbangan antara kecepatan dan daya tahan |
| ⚪ Hard | Fokus pada ketahanan untuk stint lebih panjang |

### 3. Tire Degradation Analysis
- Perhitungan tingkat keausan ban.
- Analisis umur ban.
- Perhitungan tire health.
- Simulasi degradasi berdasarkan temperatur lintasan.
- Cliff penalty ketika umur ban melewati batas tertentu.

### 4. Strategy Optimization
- Evaluasi kandidat strategi 1-Stop.
- Evaluasi kandidat strategi 2-Stop.
- Perbandingan estimasi total waktu.
- Pemilihan benchmark berdasarkan waktu simulasi terendah.

### 5. F1 Broadcast-Inspired Dashboard
- Race timing information.
- Lap time visualization.
- Tire compound indicators.
- Stint timeline.
- Pit stop information.
- Tire health monitoring.
- Race telemetry.

### 6. Telemetry Export
- Pencatatan hasil simulasi.
- Penyimpanan data telemetry.
- Ekspor hasil simulasi dalam format JSON.
- Analisis data lap demi lap.

### 7. Simulation Management
- Membuat simulasi.
- Melihat riwayat simulasi.
- Mengedit konfigurasi simulasi.
- Menghapus data simulasi.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Core programming language |
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| EJS | Server-side templating |
| SQLite | Relational database |
| Sequelize | Object Relational Mapping |
| HTML5 | Web structure |
| CSS3 | User interface styling |
| JavaScript | Frontend interaction |
| Chart.js / chart library | Data visualization, if included in the project |

---

## 🧠 Core Programming Concepts

Project ini menerapkan beberapa konsep pemrograman berikut.

### Object-Oriented Programming

- **Encapsulation:** Mengelompokkan data dan perilaku ke dalam class.
- **Inheritance:** Menggunakan class turunan untuk jenis kompon ban.
- **Polymorphism:** Mengimplementasikan perilaku perhitungan berbeda berdasarkan jenis ban.
- **Abstraction:** Menggunakan class dasar untuk merepresentasikan karakteristik umum ban.

### Asynchronous Programming

Menggunakan:
- Promise.
- Async/Await.
- Asynchronous database operations.
- File system operations.

### Database Management

Menggunakan Sequelize ORM dan SQLite untuk:
- Membuat model database.
- Mengelola data sirkuit.
- Menyimpan hasil simulasi.
- Mengimplementasikan relasi One-to-Many.

### Mathematical Algorithms

- Temperature factor.
- Tire degradation.
- Tire health calculation.
- Lap time calculation.
- Pit stop penalty.
- Total race time.
- Strategy optimization.

---

## ⚙️ Installation & Setup

### Prerequisites

Pastikan perangkat telah memiliki:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/f1-pit-wall-simulator.git
```

### 2. Enter Project Directory

```bash
cd f1-pit-wall-simulator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Application

```bash
npm start
```

Jika project menggunakan script development yang berbeda, jalankan perintah sesuai konfigurasi `package.json`.

### 5. Open in Browser

Buka alamat localhost dan port yang ditampilkan oleh terminal ketika server berjalan.

---

## 🧪 Testing

Jalankan pengujian menggunakan:

```bash
npm test
```

Pengujian digunakan untuk memeriksa fungsi dan logika utama aplikasi sesuai test case yang tersedia.

---

## 📊 Simulation Workflow

Alur kerja aplikasi:

```text
User Input
    |
    v
Race Configuration
    |
    v
Tire Compound Selection
    |
    v
Race Simulation
    |
    v
Lap Time Calculation
    |
    v
Tire Degradation Analysis
    |
    v
Pit Stop Calculation
    |
    v
Strategy Optimization
    |
    v
Telemetry Generation
    |
    v
Results Dashboard
```

---

## 📈 Benchmark & Performance Analysis

Aplikasi membandingkan strategi yang dibuat pengguna dengan strategi benchmark yang dihasilkan oleh algoritma optimasi.

Parameter evaluasi meliputi:

- Total race time.
- Number of pit stops.
- Tire compound selection.
- Tire degradation.
- Lap time consistency.
- Strategy efficiency.

Tujuan utama perbandingan adalah mengidentifikasi strategi dengan estimasi waktu balapan paling rendah berdasarkan model simulasi.

---

## 🎯 Project Objectives

1. Mengimplementasikan konsep Object-Oriented Programming.
2. Menerapkan algoritma matematis dalam simulasi balapan.
3. Menggunakan Promise dan Async/Await.
4. Mengimplementasikan database menggunakan SQLite dan Sequelize.
5. Membangun aplikasi simulasi dengan antarmuka interaktif.
6. Menerapkan algoritma pencarian strategi pit stop yang optimal.

---

**Built with passion for racing strategy and programming.**