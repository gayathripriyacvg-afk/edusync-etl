# EduSync ETL Project

This project contains the complete EduSync ETL Visualizer, converting a raw Python script into a fully structured, full-stack application!

## How to Run (Step-by-Step)

If you ever close your editor or need to restart the servers, follow these exact steps to get everything running again:

### Step 1: Start the PostgreSQL Database
Ensure your local PostgreSQL server is running on **Port 5433**.
*(We created a dedicated `pgsql_data` folder for this isolated instance).*

### Step 2: Start the FastAPI Backend
1. Open a new terminal.
2. Navigate to the backend directory:
   ```bash
   cd d:\priya-stuffs\etl-projects\edusync-etl\backend
   ```
3. Activate the virtual environment and start the Uvicorn server:
   ```bash
   .\venv\Scripts\python.exe -m uvicorn main:app --port 8001 --reload
   ```
   *(The backend is now live on `http://127.0.0.1:8001`)*

### Step 3: Start the React Frontend
1. Open a second, separate terminal.
2. Navigate to the frontend directory:
   ```bash
   cd d:\priya-stuffs\etl-projects\edusync-etl\frontend
   ```
3. Start the Vite development server:
   ```bash
   npm run dev -- --port 5176
   ```
   *(The frontend is now live on `http://localhost:5176`)*

### Step 4: Use the Application
Open your web browser (Chrome, Edge, etc.) and go to **`http://localhost:5176`**.
You can now manually insert student records and visually step through the Extract, Transform, and Load (ETL) pipeline using the interactive dashboard!
