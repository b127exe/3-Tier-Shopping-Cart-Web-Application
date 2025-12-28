from connection import get_connection

def run_migrations():
    conn = get_connection()
    cursor = conn.cursor()

    # CATEGORY TABLE
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS categories (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # PRODUCT TABLE
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            image_url VARCHAR(500) DEFAULT NULL,
            description VARCHAR(500) DEFAULT NULL,
            price DECIMAL(10,2) DEFAULT 0,
            sale_price DECIMAL(10,2) DEFAULT 0,
            rating DECIMAL(10,2) DEFAULT 0,
            review_count INT DEFAULT 0,
            is_sale TINYINT DEFAULT 0,
            category_id INT DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            CONSTRAINT fk_category
                FOREIGN KEY (category_id)
                REFERENCES categories(id)
                ON DELETE SET NULL
        )
    """)

    # ORDERS TABLE
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS orders(
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_name VARCHAR(200) NOT NULL,
            customer_email VARCHAR(200) DEFAULT NULL,
            customer_phone VARCHAR(50) DEFAULT NULL,
            grand_total DECIMAL(10,2) DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )          
    """)
    
    # ORDER PRODUCTS TABLE
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS order_products(
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT DEFAULT NULL,
            product_id INT DEFAULT NULL,
            qty INT DEFAULT 0,
            total DECIMAL(10,2) DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            CONSTRAINT fk_order
                FOREIGN KEY (order_id)
                REFERENCES orders(id)
                ON DELETE SET NULL,
            CONSTRAINT fk_product
                FOREIGN KEY (product_id)
                REFERENCES products(id)
                ON DELETE SET NULL
        )          
    """)

    cursor.close()
    conn.close()
    print("Migrations completed successfully")

if __name__ == "__main__":
    run_migrations()