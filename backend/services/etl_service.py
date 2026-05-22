import pandas as pd
from sqlalchemy import text
from sqlalchemy.orm import Session
from schemas.etl import StudentCreate, StudentRaw, StudentTransformed

class EtlService:
    @staticmethod
    def insert_raw_student(db: Session, student: StudentCreate):
        query = text("""
            INSERT INTO student_marks (student_name, maths, science, english)
            VALUES (:name, :maths, :science, :english)
            RETURNING id
        """)
        result = db.execute(query, {
            "name": student.student_name,
            "maths": student.maths,
            "science": student.science,
            "english": student.english
        })
        db.commit()
        return result.scalar()

    @staticmethod
    def get_max_dwh_id(db: Session):
        # We need to handle cases where the table doesn't exist yet
        try:
            query = text("SELECT MAX(student_id) FROM student_report")
            result = db.execute(query).scalar()
            return result if result is not None else 0
        except Exception:
            return 0

    @staticmethod
    def extract_data(db: Session, max_id: int = 0):
        query = text("SELECT * FROM student_marks WHERE id > :max_id ORDER BY id ASC")
        result = db.execute(query, {"max_id": max_id}).fetchall()
        # Convert to dict for JSON serialization
        return [{"id": r[0], "student_name": r[1], "maths": r[2], "science": r[3], "english": r[4]} for r in result]

    @staticmethod
    def calculate_grade(percentage):
        if percentage >= 90: return "A"
        elif percentage >= 70: return "B"
        else: return "C"

    @staticmethod
    def transform_data(raw_data: list):
        if not raw_data:
            return []
            
        df = pd.DataFrame(raw_data)
        df["total"] = df["maths"] + df["science"] + df["english"]
        df["percentage"] = df["total"] / 3
        df["grade"] = df["percentage"].apply(EtlService.calculate_grade)
        
        final_df = df[["id", "student_name", "total", "percentage", "grade"]].copy()
        final_df.columns = ["student_id", "student_name", "total", "percentage", "grade"]
        
        return final_df.to_dict(orient="records")

    @staticmethod
    def load_data(transformed_data: list, engine):
        if not transformed_data:
            return 0
            
        df = pd.DataFrame(transformed_data)
        df.to_sql("student_report", engine, if_exists="append", index=False)
        return len(df)

    @staticmethod
    def get_reports(db: Session):
        query = text("SELECT * FROM student_report")
        result = db.execute(query).fetchall()
        return [{"student_id": r[0], "student_name": r[1], "total": r[2], "percentage": r[3], "grade": r[4]} for r in result]

    @staticmethod
    def get_source_analytics(db: Session):
        query = text("""
            SELECT 
                COUNT(id) as total_students,
                ROUND(AVG(maths), 2) as avg_maths,
                ROUND(AVG(science), 2) as avg_science,
                ROUND(AVG(english), 2) as avg_english
            FROM student_marks
        """)
        result = db.execute(query).fetchone()
        
        students_query = text("SELECT student_name, maths, science, english FROM student_marks ORDER BY id")
        students = db.execute(students_query).fetchall()
        
        return {
            "summary": {
                "total_students": result[0] if result[0] else 0,
                "avg_maths": float(result[1]) if result[1] else 0,
                "avg_science": float(result[2]) if result[2] else 0,
                "avg_english": float(result[3]) if result[3] else 0
            },
            "students": [
                {"name": r[0], "maths": r[1], "science": r[2], "english": r[3]} 
                for r in students
            ]
        }
