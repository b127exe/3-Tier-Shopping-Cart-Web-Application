from connection import get_connection

def get_all_categories():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM categories")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data


def create_category(name):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO categories (name) VALUES (%s)",
        (name,)
    )
    conn.commit()

    category_id = cursor.lastrowid

    cursor.close()
    conn.close()

    return {"id": category_id, "name": name}