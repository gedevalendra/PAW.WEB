-- Langkah 2: Tambah diri sendiri ke tabel mahasiswa & ambil 3 mata kuliah di krs (semester 3)
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140142', 'Gede Valendra')
ON CONFLICT (nim) DO NOTHING;

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 1, 3), -- IF25-22014 Pengembangan Aplikasi Web (3 SKS)
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 2, 3), -- IF25-22017 Pengembangan Aplikasi Mobile (3 SKS)
    ((SELECT id FROM mahasiswa WHERE nim = '124140142'), 3, 3)  -- IF25-21012 Basis Data (3 SKS)
ON CONFLICT DO NOTHING;

-- Langkah 3: Query KRS lengkap semester 3 dengan JOIN tiga tabel
SELECT m.nim, m.nama AS mahasiswa, k.kode, k.nama AS matkul, k.sks, krs.semester
FROM krs
JOIN mahasiswa m ON m.id = krs.mahasiswa_id
JOIN matkul k ON k.id = krs.matkul_id
WHERE krs.semester = 3
ORDER BY m.nim, k.kode;

-- Langkah 4: Query total SKS per mahasiswa yang di atas 6 (GROUP BY & HAVING)
SELECT m.nim, m.nama, SUM(k.sks) AS total_sks
FROM krs
JOIN mahasiswa m ON m.id = krs.mahasiswa_id
JOIN matkul k ON k.id = krs.matkul_id
GROUP BY m.nim, m.nama
HAVING SUM(k.sks) > 6
ORDER BY total_sks DESC;
