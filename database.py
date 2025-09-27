from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

PG_USER     = "postgres"
PG_PASSWORD = "karthik123"
PG_HOST     = "localhost"
PG_PORT     = "5432"
PG_DBNAME   = "marine_datalake3"

DATABASE_URL = f"postgresql+psycopg2://{PG_USER}:{PG_PASSWORD}@{PG_HOST}:{PG_PORT}/{PG_DBNAME}"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(String, unique=True, index=True)
    analysis_type = Column(String)  # eDNA, Otolith, Biodiversity
    filename = Column(String)
    status = Column(String, default="Processing")
    samples = Column(Integer, default=0)
    species = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    report_path = Column(Text, nullable=True)

Base.metadata.create_all(bind=engine)
