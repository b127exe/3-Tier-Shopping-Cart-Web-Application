from connection import get_connection

def create_order(data, items):
    conn = get_connection()
    cursor = conn.cursor()

    # Create order
    cursor.execute(
        "INSERT INTO orders (customer_name, customer_email, customer_phone, grand_total) VALUES (%s, %s, %s, %s)",
        (
            data.get('customer_name'),
            data.get('customer_email', ''),
            data.get('customer_phone', ''),
            data.get('grand_total', ''),
        )
    )
    order_id = cursor.lastrowid

    # Insert order items
    for item in items:
        cursor.execute("""
            INSERT INTO order_products
            (order_id, product_id, qty, total)
            VALUES (%s, %s, %s, %s)
        """, (
            order_id,
            item["product_id"],
            item["qty"],
            item["total"]
        ))

    conn.commit()

    return {"order_id": order_id}
