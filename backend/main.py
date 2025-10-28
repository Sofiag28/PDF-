from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import StreamingResponse
from fpdf import FPDF
from io import BytesIO
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

app = FastAPI()

# Configura tu conexión
SQLALCHEMY_DATABASE_URL = "mysql+mysqlconnector://root:""@localhost/postulaciones"
engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Modelo
class Postulante(Base):
    __tablename__ = "postulantes"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(255))
    apellido = Column(String(255))
    identificacion = Column(String(255))
    vacante = Column(String(255))
    salario = Column(Float)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Endpoint para obtener postulante por id
@app.get("/postulante/{id}")
def get_postulante(id: int):
    db = SessionLocal()
    postulante = db.query(Postulante).filter(Postulante.id == id).first()
    db.close()
    if not postulante:
        raise HTTPException(status_code=404, detail="Postulante no encontrado")
    return {
        "id": postulante.id,
        "nombre": postulante.nombre,
        "apellido": postulante.apellido,
        "identificacion": postulante.identificacion,
        "vacante": postulante.vacante,
        "salario": postulante.salario
    }
@app.get("/generate-pdf/{id}")
def generate_pdf(id: int):
    db = SessionLocal()
    postulante = db.query(Postulante).filter(Postulante.id == id).first()
    db.close()

    if not postulante:
        raise HTTPException(status_code=404, detail="Postulante no encontrado")

    # Crear el PDF con estilo
    pdf = FPDF()
    pdf.add_page()

    # Encabezado
    pdf.set_fill_color(240, 240, 240)
    pdf.set_font("Arial", "B", 20)
    pdf.cell(0, 15, "Ficha del Postulante", ln=True, align="C", fill=True)
    pdf.ln(10)

    # Datos del postulante
    pdf.set_font("Arial", "", 14)
    pdf.cell(0, 10, f"ID: {postulante.id}", ln=True)
    pdf.cell(0, 10, f"Nombre: {postulante.nombre} {postulante.apellido}", ln=True)
    pdf.cell(0, 10, f"Identificación: {postulante.identificacion}", ln=True)
    pdf.cell(0, 10, f"Vacante: {postulante.vacante}", ln=True)
    pdf.cell(0, 10, f"Salario: ${postulante.salario:,.2f}", ln=True)

    # Espacio y pie de página
    pdf.ln(20)
    pdf.set_font("Arial", "I", 12)
    pdf.cell(0, 10, "Documento generado automáticamente", ln=True, align="C")

    # Enviar el PDF como respuesta
    pdf_output = BytesIO(pdf.output(dest="S").encode("latin-1"))
    return StreamingResponse(
        pdf_output,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=postulante_{id}.pdf"}
    )