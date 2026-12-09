"use client";

import { useRef, useState } from "react";

const API_URL = "http://127.0.0.1:8000";
const KATEGORI_OPSI = ["akademik", "beasiswa", "kegiatan", "umum"];

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [galat, setGalat] = useState("");
  const [hasil, setHasil] = useState(null); // { poin: string[], kategori: string }
  const controllerRef = useRef(null);

  async function handleRingkas(e) {
    e.preventDefault();
    setGalat("");
    setStatus("Meringkas pengumuman... perkiraan 2–5 detik.");
    setMemuat(true);

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const res = await fetch(`${API_URL}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => null);

      if (res.status === 502) {
        setGalat(
          `Layanan AI bermasalah (HTTP 502): ${data?.detail || "Keluaran model tidak valid."}`
        );
        setStatus("");
        return;
      }

      if (res.status === 422) {
        const pesan = Array.isArray(data?.detail)
          ? data.detail.map((d) => d.msg).join("; ")
          : "Teks harus antara 50 sampai 4200 karakter.";
        setGalat(`Validasi gagal (HTTP 422): ${pesan}`);
        setStatus("");
        return;
      }

      if (!res.ok) {
        setGalat(`Permintaan gagal (HTTP ${res.status}).`);
        setStatus("");
        return;
      }

      setHasil({
        poin: Array.isArray(data.poin) ? data.poin : [],
        kategori: data.kategori || "umum",
      });
      setStatus("Ringkasan selesai dibuat.");
    } catch (err) {
      if (err.name === "AbortError") {
        setStatus("Permintaan dibatalkan oleh pengguna.");
      } else {
        setGalat(
          `Gagal terhubung ke server FastAPI (${err.message}). Pastikan server berjalan di ${API_URL}.`
        );
        setStatus("");
      }
    } finally {
      setMemuat(false);
      controllerRef.current = null;
    }
  }

  function handleBatal() {
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
  }

  function ubahPoin(index, nilaiBaru) {
    setHasil((prev) => {
      if (!prev) return prev;
      const salinan = [...prev.poin];
      salinan[index] = nilaiBaru;
      return { ...prev, poin: salinan };
    });
  }

  function ubahKategori(kategoriBaru) {
    setHasil((prev) => (prev ? { ...prev, kategori: kategoriBaru } : prev));
  }

  return (
    <main
      style={{
        maxWidth: "740px",
        margin: "2rem auto",
        padding: "0 1rem",
        fontFamily: "sans-serif",
        lineHeight: 1.5,
      }}
    >
      <h1>Ringkas Pengumuman</h1>
      <p style={{ color: "#475569", marginTop: 0 }}>
        Tempel teks pengumuman kampus (50–4200 karakter) untuk diringkas otomatis.
      </p>

      <form onSubmit={handleRingkas}>
        <label htmlFor="teks" style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
          Teks Pengumuman ({teks.length} karakter)
        </label>
        <textarea
          id="teks"
          rows={6}
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Tempel teks pengumuman minimal 50 karakter di sini..."
          disabled={memuat}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            boxSizing: "border-box",
            fontFamily: "inherit",
          }}
        />

        <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
          <button
            type="submit"
            disabled={memuat}
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              border: "none",
              background: memuat ? "#94a3b8" : "#2563eb",
              color: "#ffffff",
              cursor: memuat ? "not-allowed" : "pointer",
              fontWeight: 600,
            }}
          >
            {memuat ? "Meringkas..." : "Ringkas"}
          </button>

          {memuat && (
            <button
              type="button"
              onClick={handleBatal}
              style={{
                padding: "8px 18px",
                borderRadius: "6px",
                border: "1px solid #dc2626",
                background: "#ffffff",
                color: "#dc2626",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Batalkan
            </button>
          )}
        </div>
      </form>

      {status && (
        <p role="status" style={{ marginTop: "12px", color: "#1d4ed8" }}>
          {status}
        </p>
      )}

      {galat && (
        <div
          role="alert"
          style={{
            marginTop: "12px",
            padding: "12px",
            borderRadius: "8px",
            background: "#fef2f2",
            border: "1px solid #fca5a5",
            color: "#b91c1c",
          }}
        >
          <strong>Galat:</strong> {galat}
        </div>
      )}

      {hasil && (
        <section
          style={{
            marginTop: "20px",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            background: "#f8fafc",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "1.1rem" }}>Hasil Ringkasan (Dapat Diedit)</h2>
            <span
              style={{
                background: "#dbeafe",
                color: "#1e40af",
                fontSize: "0.8rem",
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: "999px",
              }}
            >
              Dibuat AI
            </span>
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label htmlFor="kategori-hasil" style={{ display: "block", fontWeight: 600, marginBottom: "4px" }}>
              Kategori:
            </label>
            <select
              id="kategori-hasil"
              value={hasil.kategori}
              onChange={(e) => ubahKategori(e.target.value)}
              style={{
                padding: "6px 10px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
              }}
            >
              {KATEGORI_OPSI.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div>
            <strong style={{ display: "block", marginBottom: "6px" }}>Poin Ringkasan:</strong>
            {hasil.poin.map((p, idx) => (
              <div key={idx} style={{ marginBottom: "8px" }}>
                <textarea
                  rows={2}
                  value={p}
                  onChange={(e) => ubahPoin(idx, e.target.value)}
                  aria-label={`Poin ${idx + 1}`}
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.85rem", color: "#475569", marginBottom: 0 }}>
            Periksa dan sunting ringkasan di atas sebelum dipublikasikan.
          </p>
        </section>
      )}
    </main>
  );
}
