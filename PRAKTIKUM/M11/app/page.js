"use client";

import { useEffect, useState } from "react";

export default function Beranda() {
  const [statusApi, setStatusApi] = useState("Memuat status API...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("Berhasil fetch API KRS:", data);
        setStatusApi(data.pesan || JSON.stringify(data));
      })
      .catch((err) => {
        console.error("Gagal fetch API KRS:", err);
        setError(String(err));
        setStatusApi("Gagal terhubung ke API");
      });
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Halaman KRS (P7) — Uji CORS FastAPI</h1>
      <p>
        <strong>Status API:</strong> {statusApi}
      </p>
      {error && (
        <p style={{ color: "crimson" }}>
          <strong>Error:</strong> {error}
        </p>
      )}
    </main>
  );
}
