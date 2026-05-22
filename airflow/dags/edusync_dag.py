from datetime import datetime, timedelta
from airflow import DAG
# pyrefly: ignore [missing-import]
from airflow.providers.standard.operators.bash import BashOperator

default_args = {
    'owner': 'airflow',
    'depends_on_past': False,
    'email_on_failure': False,
    'email_on_retry': False,
    'retries': 1,
    'retry_delay': timedelta(minutes=5),
}

with DAG(
    'edusync_etl',
    default_args=default_args,
    description='A simple ETL DAG for EduSync',
    schedule=timedelta(days=1),
    start_date=datetime(2023, 1, 1),
    catchup=False,
    tags=['edusync'],
) as dag:

    # The BashOperator will navigate to the project directory and run main.py
    # using the Python environment we are setting up in WSL for Airflow
    run_etl = BashOperator(
        task_id='run_main_etl',
        bash_command='cd /mnt/d/priya-stuffs/etl-projects/edusync-etl && /mnt/d/priya-stuffs/etl-projects/edusync-etl/airflow/venv/bin/python main.py',
    )
