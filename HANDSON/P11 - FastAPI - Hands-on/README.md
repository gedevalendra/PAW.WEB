# Hands-on Pertemuan 11: Kerangka Kerja FastAPI

Membangun API mata kuliah dengan FastAPI: GET daftar dan detail, POST dengan validasi Pydantic, PUT dan DELETE, query penyaring, lalu menyambungkannya ke halaman Next.js dari P7 dengan CORS.

| Tingkat | Waktu | Yang dilatih | Sub-CPMK |
|---|---|---|---|
| Tingkat 1, Dasar | 10 menit | path operation, path parameter, query parameter, dan 404 | 11.2 |
| Tingkat 2, Menengah | 15 menit | model Pydantic, POST 201, PUT, DELETE 204, dan 422 | 11.1, 11.2 |
| Tingkat 3, Tantangan | 10 menit | CORS dan menyambungkan Next.js P7 ke API | 11.2 |
| Pengayaan | sisa | APIRouter dan dependency sederhana | 11.1 |

Soal ada di `Lembar Hands-on P11.pdf`. Setelah setiap tingkat, tukar laptop dengan teman sebelah untuk saling memeriksa sebelum lanjut. Berkas awal ada di `starter/`; salin foldernya, lalu kerjakan bagian bertanda `TODO`. Angka $A$ adalah digit terakhir NIM (kalau 0, pakai 5) dan $B$ digit kedua dari belakang (kalau 0, pakai 3).

## Persiapan

Aktifkan venv, jalankan `pip install -r requirements.txt` di `starter/`, lalu `fastapi dev main.py`. Uji setiap endpoint di `http://localhost:8000/docs`. Data disimpan di list Python dan hilang saat server dimatikan; P12 menggantinya dengan PostgreSQL.

Solusi rujukan (`solusi/`) dan kunci (`kunci/`) dipegang pengajar dan tidak ikut di repo.

---

## Dokumentasi Pengerjaan

### Bagian 1 — Langkah 1: Menjalankan Server FastAPI Pertama

Menjalankan server dari folder `starter/` (`python -m fastapi dev main.py`) pada `http://127.0.0.1:8000`.

**Output Terminal:**

![Terminal Run](./image/terminal-run.png)

**Hasil di Browser (`/`):**

![Web Run](./image/web-run.png)

### Bagian 1 — Langkah 2: Buka `/` dan `/docs` (Execute Beranda)

Menguji endpoint `GET /` melalui Swagger UI (`/docs`) → **Try it out** → **Execute** (`200 OK`).

![Docs Execute Beranda](./image/bg1.lkh2.png)

### Bagian 1 — Langkah 3 & 4: Pasang CORS & Uji Halaman KRS P7

Memasang `CORSMiddleware` untuk `http://localhost:3000` di `starter/main.py` dan membandingkan Console halaman KRS P7 (`http://localhost:3000`).

**Sebelum CORS dipasang** (`blocked by CORS policy`, `net::ERR_FAILED 200 (OK)`, `TypeError: Failed to fetch`):

![Sebelum CORS](./image/bg1.lkh4_sebelum.png)

**Sesudah CORS dipasang** (`Berhasil fetch API KRS: {pesan: 'API KRS berjalan'}`):

![Sesudah CORS](./image/bg1.lkh4_sesudah.png)

### Bagian 2 — Langkah 1: `GET /matkul` (Query Parameter `sks` & `batas`)

Mengimplementasikan `TODO 1` (`GET /matkul` dengan `sks` opsional dan `batas` bawaan `5 + 2 = 7`).

![GET Matkul](./image/bg2.lkh1.png)

### Bagian 2 — Langkah 2: `GET /matkul/{kode}` (Path Parameter & 404)

Mengimplementasikan `TODO 2` (`GET /matkul/{kode}` yang mengembalikan detail mata kuliah atau `404` bila tidak ditemukan).

![GET Matkul Detail](./image/bg2.lkh2.png)

### Bagian 2 — Langkah 3: Uji Validasi `/matkul?sks=tiga` (422)

Menguji `GET /matkul?sks=tiga` menghasilkan HTTP `422` (`int_parsing`: `"Input should be a valid integer, unable to parse string as an integer"`).

![Validasi 422](./image/bg2.lkh3.png)

### Bagian 3 — Langkah 3: Uji Validasi Body `POST /matkul` (422)

Menguji pengiriman body tidak valid di `/docs` (`POST /matkul`) dan mencatat `loc` serta `msg` pada respons HTTP `422`.

![Validasi Body POST 422](./image/bg3.lkh3.png)

### Bagian 4 — Langkah 1 & 2: 5 Endpoint CRUD `/matkul` & Pengujian di `/docs`

Melengkapi seluruh endpoint CRUD (`GET`, `GET /{kode}`, `POST`, `PUT`, `DELETE`) dan menguji respons normal, `422`, serta `404` di `/docs`.

![Uji Endpoint CRUD 1](./image/bg4.lkh2.1.png)

![Uji Endpoint CRUD 2](./image/bg4.lkh2.2.png)

