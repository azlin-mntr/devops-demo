# Panduan Demo: CI/CD Sederhana (Git → GitHub Actions → Docker)

Aplikasi: server Node.js kecil (tanpa dependensi) yang menjawab "Halo DevOps! Versi 1.0".
Pipeline: setiap `git push` ke `main` akan menjalankan tes, lalu membangun dan menerbitkan image Docker ke GitHub Container Registry (GHCR).

## Persiapan (sekali saja, sebelum presentasi)
1. Buat akun GitHub, lalu buat repo baru (mis. `devops-demo`), public lebih mudah.
2. Install: Git, Node.js 20+, Docker Desktop.
3. Salin semua file folder ini ke repo, lalu:
   ```bash
   git init -b main
   git add .
   git commit -m "Versi awal"
   git remote add origin https://github.com/USERNAME/devops-demo.git
   git push -u origin main
   ```
4. Buka tab **Actions** di GitHub, pastikan pipeline pertama berwarna hijau.
5. (Opsional) Latihan sekali supaya lancar saat presentasi.

## Alur demo (±5 menit)

### Langkah 1: Tunjukkan repo dan kode (30 dtk)
Buka `app.js`, `app.test.js`, `Dockerfile`, `.github/workflows/ci.yml`. Jelaskan: kode, tes, wadah (container), dan pipeline ada di satu repo.

### Langkah 2: Buat perubahan yang merusak tes (1 mnt)
Ubah `VERSION` di `app.js` menjadi `'2.0'` TANPA mengubah tes, lalu:
```bash
git commit -am "Naik ke versi 2.0"
git push
```
Buka tab **Actions**: job `test` berwarna **merah**, dan job `build-and-push` tidak jalan. Poin: pipeline mencegah kode bermasalah sampai ke rilis.

### Langkah 3: Perbaiki dan lihat pipeline hijau (1 mnt)
Ubah teks di `app.test.js` menjadi `'Halo DevOps! Versi 2.0'`, lalu:
```bash
git commit -am "Perbaiki tes untuk versi 2.0"
git push
```
Kedua job berwarna **hijau**. Poin: tes otomatis, build otomatis.

### Langkah 4: Tunjukkan image hasil pipeline (30 dtk)
Di halaman repo, buka **Packages** di sisi kanan. Image `ghcr.io/USERNAME/devops-demo:latest` sudah terbit.

### Langkah 5: Jalankan container (1 mnt)
```bash
docker run -p 3000:3000 ghcr.io/USERNAME/devops-demo:latest
```
Buka `http://localhost:3000` di browser: tampil **Halo DevOps! Versi 2.0**. Buka juga `/health`.
(Jika image private, jalankan `docker login ghcr.io` dulu, atau ubah visibilitas package menjadi Public.)

## Rencana cadangan: demo lokal tanpa internet
```bash
npm test                                  # tes lokal
docker build -t devops-demo .             # bangun image
docker run -p 3000:3000 devops-demo       # jalankan container
curl http://localhost:3000                # cek hasil
```

## Pertanyaan yang mungkin ditanyakan dosen
- **Apa bedanya CI dan CD?** CI: gabung kode + tes otomatis. CD: rilis otomatis (atau siap rilis).
- **Mengapa pakai Docker?** Lingkungan sama di laptop, server, dan pipeline ("works on my machine" teratasi).
- **Apa yang bisa ditambah?** Deploy ke server/cloud, monitoring (Prometheus/Grafana), uji keamanan (DevSecOps).
