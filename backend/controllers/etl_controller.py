from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from database import get_source_db, get_dwh_db, dwh_engine
from schemas.etl import StudentCreate, StudentRaw, StudentTransformed
from services.etl_service import EtlService

router = APIRouter()

@router.post("/students")
def insert_student(student: StudentCreate, db: Session = Depends(get_source_db)):
    student_id = EtlService.insert_raw_student(db, student)
    return {"message": "Student inserted successfully", "id": student_id}

@router.get("/etl/extract")
def extract(source_db: Session = Depends(get_source_db), dwh_db: Session = Depends(get_dwh_db)):
    max_id = EtlService.get_max_dwh_id(dwh_db)
    data = EtlService.extract_data(source_db, max_id)
    return {
        "status": "success", 
        "source_db": "school_source",
        "data": data,
        "extracted_count": len(data),
        "max_dwh_id_found": max_id
    }

@router.post("/etl/transform")
def transform(raw_data: list = Body(...)):
    transformed = EtlService.transform_data(raw_data)
    return {"status": "success", "data": transformed}

@router.post("/etl/load")
def load(transformed_data: list = Body(...)):
    count = EtlService.load_data(transformed_data, dwh_engine)
    return {
        "status": "success", 
        "destination_db": "school_dwh",
        "message": f"{count} records loaded into DWH (school_dwh)"
    }

@router.get("/dwh/reports")
def get_reports(db: Session = Depends(get_dwh_db)):
    data = EtlService.get_reports(db)
    return {"status": "success", "data": data}

@router.get("/analytics/source")
def get_analytics(db: Session = Depends(get_source_db)):
    data = EtlService.get_source_analytics(db)
    return {"status": "success", "data": data}
