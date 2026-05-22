import psycopg2

print('Connecting to Postgres...')
conn = psycopg2.connect(dbname='postgres', user='postgres', password='', host='localhost', port=5432)
conn.autocommit = True
cur = conn.cursor()

print('Resetting password...')
cur.execute("ALTER USER postgres WITH PASSWORD 'postgres';")

print('Creating databases...')
try:
    cur.execute('CREATE DATABASE school_source;')
except psycopg2.errors.DuplicateDatabase:
    pass

try:
    cur.execute('CREATE DATABASE school_dwh;')
except psycopg2.errors.DuplicateDatabase:
    pass

print('Success!')
