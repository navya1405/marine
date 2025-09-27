from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
from fastapi.responses import FileResponse
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
from pathlib import Path
import shutil
import pandas as pd
import uuid
import os

# ---------- DATABASE SETUP ----------
PG_USER     = "postgres"
PG_PASSWORD = "karthik123"
PG_HOST     = "localhost"
PG_PORT     = "5432"
PG_DBNAME   = "marine_datalake2"

DATABASE_URL = f"postgresql+psycopg2://{PG_USER}:{PG_PASSWORD}@{PG_HOST}:{PG_PORT}/{PG_DBNAME}"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

# ---------- MODELS ----------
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

# ---------- FASTAPI APP ----------

from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="Marine Data Analysis API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("uploads")
REPORT_DIR = Path("reports")
UPLOAD_DIR.mkdir(exist_ok=True)
REPORT_DIR.mkdir(exist_ok=True)

# ---------- HELPERS ----------
def run_ml_pipeline(file_path: Path, analysis_type: str, analysis_id: str):
    """
    Dummy ML pipeline - replace with your ML model.
    Reads CSV and extracts sample/species counts.
    """
    try:
        df = pd.read_csv(file_path) if file_path.suffix == ".csv" else pd.DataFrame()
        samples = len(df) if not df.empty else 0
        species = df['species'].nunique() if 'species' in df.columns else 0
    except Exception:
        samples, species = 0, 0

    # Simulate generating a report
    report_file = REPORT_DIR / f"{analysis_id}_report.csv"
    df.to_csv(report_file, index=False)

    # Update DB
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()
    analysis.status = "Completed"
    analysis.samples = samples
    analysis.species = species
    analysis.report_path = str(report_file)
    db.commit()
    db.close()


# ---------- ROUTES ----------
@app.post("/upload/")
async def upload_file(
    background_tasks: BackgroundTasks,
    analysis_type: str = Form(...),
    file: UploadFile = File(...)
):
    # Save file locally
    file_id = str(uuid.uuid4())
    analysis_id = f"AS{datetime.utcnow().year}{str(uuid.uuid4())[:6]}"
    file_path = UPLOAD_DIR / f"{file_id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Insert into DB
    db = SessionLocal()
    new_analysis = Analysis(
        analysis_id=analysis_id,
        analysis_type=analysis_type,
        filename=file.filename,
        status="Processing"
    )
    db.add(new_analysis)
    db.commit()
    db.close()

    # Run ML pipeline in background
    background_tasks.add_task(run_ml_pipeline, file_path, analysis_type, analysis_id)

    return {"message": "File uploaded successfully", "analysis_id": analysis_id}


@app.get("/analysis/{analysis_id}")
def get_analysis(analysis_id: str):
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()
    db.close()
    if not analysis:
        return {"error": "Analysis not found"}
    return {
        "analysis_id": analysis.analysis_id,
        "type": analysis.analysis_type,
        "status": analysis.status,
        "samples": analysis.samples,
        "species": analysis.species,
        "report": analysis.report_path
    }


@app.get("/history/")
def get_history():
    db = SessionLocal()
    analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).all()
    db.close()
    return [
        {
            "analysis_id": a.analysis_id,
            "type": a.analysis_type,
            "status": a.status,
            "samples": a.samples,
            "species": a.species,
            "created_at": a.created_at,
            "report": a.report_path
        } for a in analyses
    ]


@app.get("/download/{analysis_id}")
def download_report(analysis_id: str):
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()
    db.close()
    if not analysis or not analysis.report_path:
        return {"error": "Report not available"}
    return FileResponse(analysis.report_path, filename=f"{analysis.analysis_id}_report.csv")
