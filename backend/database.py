from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# ⚙️ Configuración MySQL
USER = "root"              
PASSWORD = ""  # tu contraseña
HOST = "localhost"
PORT = "3306"
DATABASE = "postulaciones"

# 🔗 URL de conexión
SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{USER}:{PASSWORD}@{HOST}:{PORT}/{DATABASE}"

# 🚀 Crear engine
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# 🧩 Configurar Session
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

# 🏗 Base para los modelos
class Base(DeclarativeBase):
    pass
