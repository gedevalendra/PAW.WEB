-- Langkah 2: Tambah diri sendiri ke tabel mahasiswa & ambil 3 mata kuliah di krs (semester 3)
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140142', 'Gede Valendra');

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 1, 3), -- IF25-22014 Pengembangan Aplikasi Web (3 SKS)
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 2, 3), -- IF25-22017 Pengembangan Aplikasi Mobile (3 SKS)
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 3, 3); -- IF25-21012 Basis Data (3 SKS)

-- Cek hasil INSERT
SELECT * FROM mahasiswa;
SELECT * FROM krs WHERE mahasiswa_id = (SELECT id FROM mahasiswa WHERE nim = '124140142');
