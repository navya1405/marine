import pandas as pd
from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import shutil, uuid
from datetime import datetime
from database import SessionLocal, Analysis

from ml_pipeline import run_otolith_pipeline, run_edna_pipeline, run_biodiversity_pipeline





from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Marine Data Analysis API")

# Register XML download router
from xml_download import router as xml_router
app.include_router(xml_router)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods
    allow_headers=["*"],  # Allows all headers
)

# Serve standardized directory for XML downloads
app.mount("/standardized", StaticFiles(directory="standardized"), name="standardized")

UPLOAD_DIR = Path("uploads")
REPORT_DIR = Path("reports")
UPLOAD_DIR.mkdir(exist_ok=True)
REPORT_DIR.mkdir(exist_ok=True)

def run_ml_pipeline(file_path: Path, analysis_type: str, analysis_id: str):
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()

    ext = file_path.suffix.lower()
    # For eDNA, allow both .csv and .fas/.fasta files for taxonomy extraction or ML
    if analysis_type.lower() == "edna" and ext in [".fas", ".fasta", ".csv"]:
        result = run_edna_pipeline(file_path, analysis_id=analysis_id)
    else:
        # Standardize for other types
        from standardize import standardize_fasta, standardize_netcdf, standardize_xml, standardize_json, clean_csv
        csv_path = file_path
        std_dir = Path("standardized")
        std_dir.mkdir(exist_ok=True)
        try:
            if ext in [".fas", ".fasta"]:
                standardize_fasta(file_path)
                csv_path = std_dir / (file_path.stem + ".csv")
            elif ext == ".nc":
                standardize_netcdf(file_path)
                csv_path = std_dir / (file_path.stem + ".csv")
            elif ext == ".xml":
                standardize_xml(file_path)
                csv_path = std_dir / (file_path.stem + ".csv")
            elif ext == ".json":
                standardize_json(file_path)
                csv_path = std_dir / (file_path.stem + ".csv")
            elif ext == ".csv":
                clean_csv(file_path)
                import pandas as pd
                from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
                from fastapi.responses import FileResponse
                from fastapi.staticfiles import StaticFiles
                from pathlib import Path
                import shutil, uuid
                from datetime import datetime
                from database import SessionLocal, Analysis

                from ml_pipeline import run_otolith_pipeline, run_edna_pipeline, run_biodiversity_pipeline

                # Register XML download router
                from xml_download import router as xml_router

                app = FastAPI(title="Marine Data Analysis API")
                app.include_router(xml_router)
        except Exception as e:
            result = {"samples": 0, "species": 0, "metrics": {"error": f"Standardization failed: {e}"}}
            csv_path = file_path
    report_file = REPORT_DIR / f"{analysis_id}_report.csv"
    pd.DataFrame([result]).to_csv(report_file, index=False)

    analysis.status = "Completed"
    analysis.samples = result["samples"]
    analysis.species = result["species"]
    analysis.report_path = str(report_file)
    db.commit()
    db.close()
    

@app.post("/upload/")
async def upload_file(background_tasks: BackgroundTasks, analysis_type: str = Form(...), file: UploadFile = File(...)):
    file_id = str(uuid.uuid4())
    analysis_id = f"AS{datetime.utcnow().year}{str(uuid.uuid4())[:6]}"
    file_path = UPLOAD_DIR / f"{file_id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    db = SessionLocal()
    new_analysis = Analysis(analysis_id=analysis_id, analysis_type=analysis_type, filename=file.filename, status="Processing")
    db.add(new_analysis)
    db.commit()
    db.close()

    background_tasks.add_task(run_ml_pipeline, file_path, analysis_type, analysis_id)

    return {"message": "File uploaded successfully", "analysis_id": analysis_id}

@app.get("/analysis/{analysis_id}")
def get_analysis(analysis_id: str):
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()
    db.close()
    return analysis.__dict__ if analysis else {"error": "Not found"}

@app.get("/history/")
def get_history():
    db = SessionLocal()
    analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).all()
    db.close()
    return [a.__dict__ for a in analyses]

@app.get("/download/{analysis_id}")
def download_report(analysis_id: str):
    db = SessionLocal()
    analysis = db.query(Analysis).filter(Analysis.analysis_id == analysis_id).first()
    db.close()
    if not analysis or not analysis.report_path:
        return {"error": "Report not available"}
    return FileResponse(analysis.report_path, filename=f"{analysis.analysis_id}_report.csv")
