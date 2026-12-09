from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.models import Matkul

# Sesi 1: db.add() TANPA db.commit()
with Session(engine) as db:
    baru = Matkul(kode="IF25-22098", nama="Tanpa Commit", sks=3)
    db.add(baru)
    print("db.add(IF25-22098) dipanggil TANPA db.commit(), lalu sesi ditutup...")

# Sesi 2: Cek apakah IF25-22098 tersimpan di PostgreSQL
with Session(engine) as db2:
    stmt = select(Matkul).where(Matkul.sks == 3).order_by(Matkul.nama)
    daftar = db2.scalars(stmt).all()

    print("\nDaftar mata kuliah ber-SKS 3 di PostgreSQL (sesi baru):")
    for m in daftar:
        print(f"- {m.kode} | {m.nama} ({m.sks} SKS)")
