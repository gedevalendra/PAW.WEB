"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const API_URL = "http://127.0.0.1:8000";
const BATAS_SKS = 24; // 20 + B (NIM 124140142 -> B = 4)

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");
  const [diambil, setDiambil] = useState([]);

  async function muatMatkul() {
    setMemuat(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/matkul`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMatkul(data);
    } catch (err) {
      setError(`Gagal memuat daftar mata kuliah: ${err.message}`);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatMatkul();
  }, []);

  const totalSks = matkul
    .filter((m) => diambil.includes(m.kode))
    .reduce((acc, m) => acc + m.sks, 0);

  function toggleAmbil(kode) {
    const target = matkul.find((m) => m.kode === kode);
    if (!target) return;
    if (diambil.includes(kode)) {
      setDiambil((prev) => prev.filter((k) => k !== kode));
    } else {
      if (totalSks + target.sks > BATAS_SKS) {
        alert(`Melebihi batas maksimal ${BATAS_SKS} SKS!`);
        return;
      }
      setDiambil((prev) => [...prev, kode]);
    }
  }

  async function hapusMatkul(kode) {
    try {
      const res = await fetch(`${API_URL}/matkul/${encodeURIComponent(kode)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setDiambil((prev) => prev.filter((k) => k !== kode));
      await muatMatkul();
    } catch (err) {
      setError(`Gagal menghapus ${kode}: ${err.message}`);
    }
  }

  return (
    <main style={{ maxWidth: "720px", margin: "2rem auto", padding: "0 1rem", fontFamily: "sans-serif" }}>
      <h1>Halaman KRS — Terhubung ke FastAPI</h1>
      <p style={{ marginBottom: "1.25rem", color: "#334155" }}>
        <strong>Total SKS diambil:</strong> {totalSks} / {BATAS_SKS} SKS
      </p>

      {memuat && <p>Memuat daftar mata kuliah dari API...</p>}
      {error && <p style={{ color: "#dc2626" }}>{error}</p>}

      {!memuat && !error && matkul.length === 0 && (
        <p>Belum ada data mata kuliah.</p>
      )}

      {!memuat &&
        matkul.map((m) => (
          <KartuMatkul
            key={m.kode}
            kode={m.kode}
            nama={m.nama}
            sks={m.sks}
            diambil={diambil.includes(m.kode)}
            onToggleAmbil={toggleAmbil}
            onHapus={hapusMatkul}
          />
        ))}
    </main>
  );
}
