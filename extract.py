import pandas as pd
import psycopg2
from db_config import SOURCE_DB

def extract_data():
    conn = psycopg2.connect(**SOURCE_DB)
    query = "SELECT * FROM student_marks"
    df = pd.read_sql(query, conn)
    conn.close()
    print("Data Extracted Successfully")
    return df
