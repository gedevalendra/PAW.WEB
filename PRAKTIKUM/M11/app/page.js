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

  // State formulir tambah mata kuliah
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [pesanForm, setPesanForm] = useState("");
  const [mengirim, setMengirim] = useState(false);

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

  function toggleAmbil(kodeTarget) {
    const target = matkul.find((m) => m.kode === kodeTarget);
    if (!target) return;
    if (diambil.includes(kodeTarget)) {
      setDiambil((prev) => prev.filter((k) => k !== kodeTarget));
    } else {
      if (totalSks + target.sks > BATAS_SKS) {
        alert(`Melebihi batas maksimal ${BATAS_SKS} SKS!`);
        return;
      }
      setDiambil((prev) => [...prev, kodeTarget]);
    }
  }

  async function hapusMatkul(kodeTarget) {
    try {
      const res = await fetch(
        `${API_URL}/matkul/${encodeURIComponent(kodeTarget)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setDiambil((prev) => prev.filter((k) => k !== kodeTarget));
      await muatMatkul();
    } catch (err) {
      setError(`Gagal menghapus ${kodeTarget}: ${err.message}`);
    }
  }

  async function handleTambah(e) {
    e.preventDefault();
    setFieldErrors({});
    setPesanForm("");
    setMengirim(true);

    const nilaiSks =
      sks.trim() === ""
        ? ""
        : Number.isNaN(Number(sks))
          ? sks
          : Number(sks);

    try {
      const res = await fetch(`${API_URL}/matkul`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kode: kode.trim(),
          nama: nama.trim(),
          sks: nilaiSks,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.status === 422 && Array.isArray(data?.detail)) {
        const petaError = {};
        for (const item of data.detail) {
          const kolom = item.loc?.[item.loc.length - 1];
          if (kolom) {
            petaError[kolom] = item.msg;
          }
        }
        setFieldErrors(petaError);
        setPesanForm("Validasi gagal (HTTP 422). Periksa kolom yang ditandai.");
        return;
      }

      if (res.status === 409) {
        setFieldErrors({
          kode: data?.detail || "Kode mata kuliah sudah ada",
        });
        setPesanForm("Gagal menambah (HTTP 409 Conflict).");
        return;
      }

      if (!res.ok) {
        setPesanForm(`Gagal menambah mata kuliah (HTTP ${res.status}).`);
        return;
      }

      setKode("");
      setNama("");
      setSks("");
      setPesanForm(`Berhasil menambahkan ${data.kode} — ${data.nama}.`);
      await muatMatkul();
    } catch (err) {
      setPesanForm(`Gagal terhubung ke API: ${err.message}`);
    } finally {
      setMengirim(false);
    }
  }

  const inputStyle = (punyaError) => ({
    width: "100%",
    padding: "8px 10px",
    borderRadius: "6px",
    border: `1px solid ${punyaError ? "#dc2626" : "#cbd5e1"}`,
    boxSizing: "border-box",
  });

  return (
    <main
      style={{
        maxWidth: "720px",
        margin: "2rem auto",
        padding: "0 1rem",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Halaman KRS — Terhubung ke FastAPI</h1>
      <p style={{ marginBottom: "1.25rem", color: "#334155" }}>
        <strong>Total SKS diambil:</strong> {totalSks} / {BATAS_SKS} SKS
      </p>

      <section
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "1.5rem",
          background: "#f8fafc",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>
          Tambah Mata Kuliah
        </h2>
        <form onSubmit={handleTambah} noValidate>
          <div style={{ marginBottom: "12px" }}>
            <label htmlFor="kode" style={{ display: "block", marginBottom: "4px" }}>
              Kode (pola <code>IF25-22099</code>)
            </label>
            <input
              id="kode"
              type="text"
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              placeholder="IF25-22099"
              style={inputStyle(Boolean(fieldErrors.kode))}
            />
            {fieldErrors.kode && (
              <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
                {fieldErrors.kode}
              </p>
            )}
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label htmlFor="nama" style={{ display: "block", marginBottom: "4px" }}>
              Nama Mata Kuliah (min. 3 karakter)
            </label>
            <input
              id="nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Keamanan Web"
              style={inputStyle(Boolean(fieldErrors.nama))}
            />
            {fieldErrors.nama && (
              <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
                {fieldErrors.nama}
              </p>
            )}
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label htmlFor="sks" style={{ display: "block", marginBottom: "4px" }}>
              SKS (1–6)
            </label>
            <input
              id="sks"
              type="text"
              value={sks}
              onChange={(e) => setSks(e.target.value)}
              placeholder="3"
              style={inputStyle(Boolean(fieldErrors.sks))}
            />
            {fieldErrors.sks && (
              <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
                {fieldErrors.sks}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={mengirim}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              background: "#2563eb",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            {mengirim ? "Mengirim..." : "Tambah Mata Kuliah"}
          </button>

          {pesanForm && (
            <p
              style={{
                marginTop: "10px",
                marginBottom: 0,
                fontSize: "0.9rem",
                color: Object.keys(fieldErrors).length > 0 ? "#dc2626" : "#15803d",
              }}
            >
              {pesanForm}
            </p>
          )}
        </form>
      </section>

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
