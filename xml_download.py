from fastapi import APIRouter
from fastapi.responses import FileResponse
from pathlib import Path

router = APIRouter()

UPLOAD_DIR = Path("uploads")

@router.get("/uploads/{xml_name}")
def get_taxonomy_xml(xml_name: str):
    xml_path = UPLOAD_DIR / xml_name
    if not xml_path.exists():
        return {"error": "XML file not found"}
    return FileResponse(str(xml_path), filename=xml_name, media_type="application/xml")
