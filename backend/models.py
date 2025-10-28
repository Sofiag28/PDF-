from sqlalchemy import Column, Integer, String, Float
from database import Base  # 👈 IMPORTANTE: importar Base desde database.py

class Postulante(Base):
    __tablename__ = "postulantes"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100))
    apellido = Column(String(100))
    identificacion = Column(String(50), unique=True, index=True)
    vacante = Column(String(100))
    salario = Column(Float)
