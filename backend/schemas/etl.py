from pydantic import BaseModel
from typing import List, Optional

class StudentCreate(BaseModel):
    student_name: str
    maths: int
    science: int
    english: int

class StudentRaw(StudentCreate):
    id: int

class StudentTransformed(BaseModel):
    student_id: int
    student_name: str
    total: int
    percentage: float
    grade: str
