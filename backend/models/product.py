from connection import get_connection

def get_all_products():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT p.*, c.name AS category_name
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
    """)
    data = cursor.fetchall()

    cursor.close()
    conn.close()
    
    return data


def create_product(data):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO products
        (name, description, image_url, price, sale_price, category_id, is_sale)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """, (
        data.get("name"),
        data.get("description", ""),
        data.get("image_url", ""),
        data.get("price", 0),
        data.get("sale_price", 0),
        data.get("category_id"),
        data.get("is_sale", False)
    ))

    conn.commit()
    product_id = cursor.lastrowid

    cursor.close()
    conn.close()

    return {"id": product_id, "name": data["name"]}