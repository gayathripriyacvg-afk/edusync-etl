# pyrefly: ignore [missing-import]
from sqlalchemy import create_engine
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import sessionmaker

# We will connect directly using SQLAlchemy since we are building an API
SOURCE_DB_URL = "postgresql://postgres:postgres@localhost:5432/school_source"
DWH_DB_URL = "postgresql://postgres:postgres@localhost:5432/school_dwh"

source_engine = create_engine(SOURCE_DB_URL)
SourceSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=source_engine)

dwh_engine = create_engine(DWH_DB_URL)
DwhSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=dwh_engine)

def get_source_db():
    db = SourceSessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_dwh_db():
    db = DwhSessionLocal()
    try:
        yield db
    finally:
        db.close()
