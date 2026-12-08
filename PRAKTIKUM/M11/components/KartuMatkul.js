import styles from "./kartu.module.css";

export default function KartuMatkul({
  kode,
  nama,
  sks,
  diambil,
  onToggleAmbil,
  onHapus,
}) {
  return (
    <article className={styles.kartu}>
      <div className={styles.info}>
        <h2>{nama}</h2>
        <p className={styles.meta}>
          {kode} &middot; {sks} SKS
        </p>
      </div>
      <div className={styles.aksi}>
        <button
          type="button"
          className={diambil ? styles.tombolBatal : styles.tombol}
          onClick={() => onToggleAmbil(kode)}
        >
          {diambil ? "Batal" : "Ambil"}
        </button>
        <button
          type="button"
          className={styles.tombolHapus}
          onClick={() => onHapus(kode)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}
