# Hands-on Pertemuan 12: Basis Data PostgreSQL

Membuat basis data KRS di PostgreSQL, menulis query SQL dengan JOIN dan GROUP BY, lalu mengganti list Python di API P11 dengan SQLAlchemy dan migrasi Alembic.

| Tingkat | Waktu | Yang dilatih | Sub-CPMK |
|---|---|---|---|
| Tingkat 1, Dasar | 10 menit | SELECT, WHERE, ORDER BY, INSERT, UPDATE di psql | 12.1 |
| Tingkat 2, Menengah | 15 menit | JOIN tiga tabel, GROUP BY, HAVING | 12.1 |
| Tingkat 3, Tantangan | 10 menit | FastAPI dengan SQLAlchemy menggantikan list Python | 12.2 |
| Pengayaan | sisa | migrasi dengan Alembic | 12.2 |

Soal ada di `Lembar Hands-on P12.pdf`. Setelah setiap tingkat, tukar laptop dengan teman sebelah untuk saling memeriksa sebelum lanjut. Berkas awal ada di `starter/`; salin foldernya, lalu kerjakan bagian bertanda `TODO`. Angka $A$ adalah digit terakhir NIM (kalau 0, pakai 5) dan $B$ digit kedua dari belakang (kalau 0, pakai 3).

## Persiapan

Buat basis data `krs_NIM` dan pengguna sendiri. Jalankan `psql -d krs_NIM -f schema.sql` lalu `-f seed.sql` dari folder `starter/`. Salin `.env.example` menjadi `.env` dan isi `DATABASE_URL`. Pasang pustaka dengan `pip install -r requirements.txt`.

Solusi rujukan (`solusi/`) dan kunci (`kunci/`) dipegang pengajar dan tidak ikut di repo.

---

## Dokumentasi Pengerjaan

### Bagian 1 — Langkah 1: Membuat Database `krs_124140142`, `schema.sql`, & `seed.sql`

Membuat database `krs_124140142`, menjalankan `schema.sql` dan `seed.sql`, lalu memeriksa daftar tabel dengan `\dt`.

![Buat DB dan Seed](./image/bg1.lkh1.png)

### Bagian 1 — Langkah 2: `INSERT` Mahasiswa & 3 Mata Kuliah ke `krs`

Menambahkan data diri (`124140142` — `Gede Valendra`) ke tabel `mahasiswa` dan 3 mata kuliah semester 3 ke tabel `krs` melalui `query.sql`.

![Insert Mahasiswa dan KRS](./image/bg1.lkh2.png)

### Bagian 1 — Langkah 3: Query KRS Semester 3 (`JOIN` Tiga Tabel)

Menggabungkan tabel `krs`, `mahasiswa`, dan `matkul` untuk menampilkan KRS lengkap semester 3.

![JOIN Tiga Tabel Semester 3](./image/bg1.lkh3.png)

### Bagian 1 — Langkah 4: Total SKS per Mahasiswa `> 6` (`GROUP BY` & `HAVING`)

Menghitung total SKS tiap mahasiswa yang melebihi 6 SKS menggunakan `SUM`, `GROUP BY`, dan `HAVING`.

![Total SKS GROUP BY HAVING](./image/bg1.lkh4.png)

### Bagian 2 — Langkah 1 & 2: SQLAlchemy `database.py`, `models.py`, & `coba.py`

Melengkapi `get_db()` dan model `Matkul(Base)`, lalu menjalankan `coba.py` untuk mencetak mata kuliah ber-SKS 3 urut nama.

![SQLAlchemy coba.py](./image/bg2.lkh2.png)

### Bagian 3 — Langkah 1–4: Alembic, FastAPI + PostgreSQL, & Uji Persistensi

Inisialisasi Alembic, migrasi kolom `deskripsi` (`alembic upgrade head`), endpoint CRUD `/matkul` ke PostgreSQL, serta bukti data tetap ada setelah server dimatikan dan dinyalakan ulang.

![Uji Persistensi PostgreSQL](./image/bg3.lkh4.png)

