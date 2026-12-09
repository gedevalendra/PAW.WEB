from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Matkul

app = FastAPI(title="API KRS dengan PostgreSQL")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

Sesi = Annotated[Session, Depends(get_db)]


class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)
    deskripsi: str | None = None


class MatkulOut(MatkulIn):
    id: int
    model_config = ConfigDict(from_attributes=True)


@app.get("/")
def beranda():
    return {"pesan": "API KRS dengan PostgreSQL berjalan"}


@app.get("/matkul", response_model=list[MatkulOut])
def daftar(db: Sesi, sks: int | None = None, batas: int = 7):
    stmt = select(Matkul)
    if sks is not None:
        stmt = stmt.where(Matkul.sks == sks)
    stmt = stmt.order_by(Matkul.nama).limit(batas)
    return db.scalars(stmt).all()


@app.get("/matkul/{kode}", response_model=MatkulOut)
def detail(kode: str, db: Sesi):
    matkul = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if matkul is None:
        raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
    return matkul


@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn, db: Sesi):
    baru = Matkul(**m.model_dump())
    db.add(baru)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    db.refresh(baru)
    return baru


@app.put("/matkul/{kode}", response_model=MatkulOut)
def ubah(kode: str, m: MatkulIn, db: Sesi):
    matkul = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if matkul is None:
        raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
    matkul.kode = m.kode
    matkul.nama = m.nama
    matkul.sks = m.sks
    matkul.deskripsi = m.deskripsi
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    db.refresh(matkul)
    return matkul


@app.delete("/matkul/{kode}", status_code=204)
def hapus(kode: str, db: Sesi):
    matkul = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if matkul is None:
        raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
    db.delete(matkul)
    db.commit()
