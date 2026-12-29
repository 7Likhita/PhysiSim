
import os
from pathlib import Path
import mysql.connector


def get_db_connection():
    password = os.getenv("TIDB_PASSWORD")

    if not password:
        raise RuntimeError(
            "TIDB_PASSWORD environment variable is not set."
        )

    ca_cert = Path(__file__).resolve().parent / "isrgrootx1.pem"

    connection = mysql.connector.connect(
        host="gateway01.ap-southeast-1.prod.aws.tidbcloud.com",
        port=4000,
        user="3cpeZ3Qu9utMtpr.root",
        password=password,
        database="physisim_db",
        ssl_ca=str(ca_cert),
        ssl_verify_cert=True,
        ssl_verify_identity=True
    )

    return connection
