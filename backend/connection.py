import mysql.connector as connector

__cnx = None

def get_connection():
    global __cnx

    __cnx = connector.connect(
        host="localhost",
        user="root",
        password="",
        database="martx_db",
        autocommit=True
    )

    return __cnx