from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers.etl_controller import router as etl_router

app = FastAPI(title="EduSync ETL Visualizer")

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(etl_router, prefix="/api", tags=["ETL"])

@app.get("/")
def root():
    return {"message": "EduSync Step-by-Step ETL API is running!"}
