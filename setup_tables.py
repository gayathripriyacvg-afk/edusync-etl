import psycopg2

print("Creating tables in school_source...")
conn = psycopg2.connect(dbname='school_source', user='postgres', password='postgres', host='localhost', port=5432)
conn.autocommit = True
with conn.cursor() as cur:
    with open('sql/source_tables.sql') as f:
        cur.execute(f.read())
conn.close()

print("Creating tables in school_dwh...")
conn = psycopg2.connect(dbname='school_dwh', user='postgres', password='postgres', host='localhost', port=5432)
conn.autocommit = True
with conn.cursor() as cur:
    with open('sql/dwh_tables.sql') as f:
        cur.execute(f.read())
conn.close()

print("Tables created successfully!")
