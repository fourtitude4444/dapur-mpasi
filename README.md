# 🥣 DAPUR MPASI - Website Blog & Menu MPASI Sehat Bayi

> **Panduan Lengkap untuk Pemula (Non-IT)**: Mulai dari instalasi di komputer lokal, setup Notion CMS, push ke GitHub, hingga website tayang (live) di Vercel!

Website ini dibangun menggunakan teknologi modern:
- **Framework**: [Astro v4+](https://astro.build/) (Static Site Generation / SSG - Super Cepat, Skor SEO 95+)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) dengan tema Playful, Ceria, & Ramah Anak
- **Headless CMS**: [Notion API](https://developers.notion.com/) (Menulis artikel semudah mengetik di Notion)
- **Bahasa**: TypeScript (Aman & Terstruktur)
- **Deployment**: GitHub + Vercel

---

## 📑 Daftar Isi
1. [Cara Menjalankan Website di Komputer Sendiri (Localhost)](#1-cara-menjalankan-di-komputer-sendiri)
2. [Panduan Lengkap Setup Notion CMS (Untuk Pemula)](#2-panduan-setup-notion-cms)
3. [Cara Menghubungkan Notion ke Website (.env)](#3-menghubungkan-notion-ke-website)
4. [Cara Upload / Push ke GitHub](#4-cara-push-ke-github)
5. [Cara Deploy Gratis ke Vercel](#5-cara-deploy-ke-vercel)
6. [Struktur File Project](#6-struktur-file-project)

---

## 1. Cara Menjalankan di Komputer Sendiri

### Langkah A: Buka Terminal di Folder Ini
Pastikan Anda berada di folder project ini:
```bash
c:\Users\ASUS\OneDrive\Desktop\tugas blog seo
```

### Langkah B: Jalankan Perintah Development
Cukup ketik perintah ini di terminal:
```bash
npm run dev
```

Buka browser Anda (Google Chrome, Firefox, atau Edge) lalu kunjungi alamat:
👉 **`http://localhost:4321`**

> **Catatan Menarik**: Website sudah dilengkapi dengan **data contoh MPASI otomatis**! Jadi walaupun Anda belum membuat database Notion, website langsung menyala indah dan bisa Anda jelajahi.

---

## 2. Panduan Setup Notion CMS

Sebagai non-IT, Anda bisa mengelola konten artikel melalui Notion secara gratis dan mudah!

### Langkah 2.1: Buat Akun & Internal Integration (Mendapatkan NOTION_TOKEN)
1. Buka browser dan kunjungi: **[https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)**
2. Login menggunakan akun Notion Anda.
3. Klik tombol **`+ New integration`** (Integrasi Baru).
4. Isi formulir integrasi:
   - **Name**: Beri nama `Dapur MPASI CMS`
   - **Associated workspace**: Pilih workspace Notion Anda
   - **Capabilities**: Biarkan default (Read content, Update content, Insert content)
5. Klik tombol **`Save`** / **`Submit`**.
6. Anda akan melihat **Internal Integration Secret** yang berawalan `secret_...`.
7. Klik tombol **`Show`** lalu **`Copy`**. Ini adalah **`NOTION_TOKEN`** Anda! Simpan baik-baik di catatan.

---

### Langkah 2.2: Buat Database Notion untuk Artikel MPASI
1. Buka aplikasi atau web Notion Anda, buat halaman baru (New Page) dengan nama **`Database Artikel MPASI`**.
2. Pilih format **Table** lalu klik **`New database`**.
3. Atur kolom (Properties) database dengan nama dan jenis tipe data persis seperti tabel di bawah ini:

| Nama Kolom (Property) | Tipe Data di Notion | Keterangan & Pilihan |
| :--- | :--- | :--- |
| **`Title`** | **Title** (Bawaan) | Judul artikel (Contoh: *Panduan MPASI 6 Bulan*) |
| **`Slug`** | **Rich Text** | URL ramah SEO tanpa spasi (Contoh: *panduan-mpasi-6-bulan*) |
| **`Status`** | **Select** | Buat 2 opsi: `Published` dan `Draft` |
| **`Date`** | **Date** | Tanggal publikasi artikel |
| **`Tags`** | **Multi-select** | Pilihan tag: `MPASI 6 Bulan`, `MPASI 9 Bulan`, `MPASI 12+ Bulan`, `Nutrisi Bayi`, `Tips MPASI`, `Resep MPASI` |
| **`Excerpt`** | **Rich Text** | Ringkasan isi artikel (150-160 karakter untuk SEO Google) |
| **`Cover`** | **Files & media** | Gambar sampul resep/artikel MPASI |

---

### Langkah 2.3: Berikan Akses Integrasi ke Database (PENTING!)
Jika langkah ini dilewati, website tidak akan bisa membaca database Anda:
1. Di halaman Database Notion yang baru Anda buat, lihat pojok kanan atas.
2. Klik ikon titik tiga **`...`** atau tombol **`Share`**.
3. Pilih opsi **`Connections`** / **`Add connections`**.
4. Cari nama integrasi yang Anda buat tadi: **`Dapur MPASI CMS`**.
5. Klik **`Confirm`**. Sekarang integrasi sudah memiliki izin membaca artikel!

---

### Langkah 2.4: Ambil NOTION_DATABASE_ID
1. Salin link halaman Database Notion Anda (klik tombol *Share* -> *Copy link*).
2. Link akan berbentuk seperti ini:
   ```
   https://www.notion.so/workspace/32_KARAKTER_DATABASE_ID?v=xxxxxxxx
   ```
3. Bagian 32 karakter alfanumerik sebelum tanda tanya `?v=` adalah **`NOTION_DATABASE_ID`** Anda.
   *(Contoh: `4a8f912b7c4d4456980a12e345678901`)*

---

## 3. Menghubungkan Notion ke Website

1. Buka folder project Anda di text editor.
2. Buat file baru bernama **`.env`** (atau duplikat dari `.env.example`).
3. Masukkan kode berikut dengan token milik Anda:
```env
NOTION_TOKEN=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
SITE_URL=https://dapur-mpasi.vercel.app
```
4. Simpan file. Restart server Astro (`Ctrl + C` di terminal lalu ketik `npm run dev` lagi).
5. Sekarang artikel di website akan langsung tersambung otomatis dengan tulisan yang Anda buat di Notion!

---

## 4. Cara Push ke GitHub

Agar project Anda aman tersimpan di cloud dan siap di-deploy:

### Langkah A: Buat Repositori Baru di GitHub
1. Buka **[https://github.com/new](https://github.com/new)**
2. Beri nama repositori: `dapur-mpasi`
3. Pilih **Public** atau **Private**
4. Jangan centang "Add a README file" (karena kita sudah punya)
5. Klik **Create repository**.

### Langkah B: Jalankan Perintah Git di Terminal
Buka terminal di folder project dan jalankan baris perintah ini satu per satu:
```bash
git init
git add .
git commit -m "feat: inisialisasi website Dapur MPASI lengkap dengan Notion CMS dan SEO"
git branch -M main
git remote add origin https://github.com/USERNAME-ANDA/dapur-mpasi.git
git push -u origin main
```
*(Ganti `USERNAME-ANDA` dengan username GitHub Anda).*

---

## 5. Cara Deploy ke Vercel

Vercel adalah layanan hosting gratis tercepat untuk Astro!

1. Buka **[https://vercel.com](https://vercel.com)** dan login menggunakan akun GitHub Anda.
2. Klik tombol **`Add New...`** -> **`Project`**.
3. Pilih repositori **`dapur-mpasi`** lalu klik **`Import`**.
4. Di bagian **Environment Variables**, tambahkan 2 variabel rahasia Notion Anda:
   - Key: `NOTION_TOKEN` | Value: *(Isi token secret Notion Anda)*
   - Key: `NOTION_DATABASE_ID` | Value: *(Isi database ID Notion Anda)*
5. Klik tombol **`Deploy`**.
6. Tunggu sekitar 1 menit. Website Anda resmi tayang di internet dengan domain gratis seperti:
   👉 `https://dapur-mpasi.vercel.app`

---

## 6. Fitur Unggulan Website DAPUR MPASI

- 🌟 **Skor SEO & Lighthouse 90+**: Lengkap dengan meta tags otomatis, Open Graph (WhatsApp & Facebook share), Twitter Card, Canonical URL, dan robots.txt.
- 📐 **Schema.org JSON-LD**: Format data terstruktur Google untuk `Article`, `Organization`, dan `BreadcrumbList`.
- 👶 **Desain Playful & Ceria**: Menggunakan palet warna buah dan sayur (warna brand ceria), font ramah anak (*Fredoka* & *Plus Jakarta Sans*), dan micro-animation lembut.
- 🌓 **Dark / Light Mode Toggle**: Pengguna dapat membaca menu MPASI dengan nyaman di malam hari tanpa silau.
- ⚡ **Pencarian Cepat & Filter Umur**: Orang tua dapat langsung memfilter menu berdasarkan usia bayi (6-8 bulan, 9-11 bulan, 12+ bulan) atau mengetik bahan seperti "ikan", "hati ayam", atau "alpukat".

---

<p align="center">
  Dibuat dengan ❤️ untuk mendampingi masa emas gizi buah hati Indonesia. 🇮🇩
</p>
