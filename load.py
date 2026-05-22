import psycopg2
from sqlalchemy import create_engine
from db_config import DEST_DB

def load_data(df):
    engine = create_engine(
        f"postgresql://{DEST_DB['user']}:{DEST_DB['password']}"
        f"@{DEST_DB['host']}:{DEST_DB['port']}"
        f"/{DEST_DB['database']}"
    )
    df.to_sql(
        "student_report",
        engine,
        if_exists="append",
        index=False
    )
    print("Data Loaded Successfully")
