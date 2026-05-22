import platform
import os

db_host = "localhost"

if platform.system() == "Linux" and "microsoft" in platform.release().lower():
    # We are inside WSL. Get the Windows host IP from the default nameserver.
    try:
        with open('/etc/resolv.conf', 'r') as f:
            for line in f:
                if line.startswith('nameserver'):
                    db_host = line.strip().split()[1]
                    break
    except Exception:
        db_host = "172.20.224.1" # Fallback

SOURCE_DB = {
    "host": db_host,
    "database": "school_source",
    "user": "postgres",
    "password": "",
    "port": "5433"
}

DEST_DB = {
    "host": db_host,
    "database": "school_dwh",
    "user": "postgres",
    "password": "",
    "port": "5433"
}
