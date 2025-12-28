from flask import Flask, jsonify, request
from flask_cors import CORS
from models.category import get_all_categories, create_category
from models.product import get_all_products, create_product
from models.order import create_order
app = Flask(__name__)

CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:5173", "http://127.0.0.1:5173"],
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"],
        "supports_credentials": True
    }
})

@app.route("/api/categories", methods=['GET'])
def categories():
    return jsonify({
        "success": True,
        "message": "Categories fetch successfully",
        "data": get_all_categories()
    }), 200


@app.route("/api/categories", methods=['POST'])
def add_category():
    try:
        data = request.json
        
        if not data or 'name' not in data:
            return jsonify({
                "success": False,
                "message": "Category name is required"
            }), 400
        
        result = create_category(data["name"])
        
        return jsonify({
            "success": True,
            "message": "Category created successfully",
            "data": result
        }), 201
        
    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

  
@app.route("/api/products", methods=['GET'])
def products():
    return jsonify({
        "success": True,
        "message": "Products fetch successfully",
        "data": get_all_products()
    }), 200


@app.route("/api/products", methods=['POST'])
def add_product():
    try:
        data = request.json

        if not data:
            return jsonify({
                "success": False,
                "message": "Request body is required"
            }), 400

        name = data.get("name")
        price = data.get("price")
        category_id = data.get("category_id")

        if not name or not isinstance(name, str):
            return jsonify({
                "success": False,
                "message": "Product name is required"
            }), 400

        if price is None or not isinstance(price, (int, float)) or price < 0:
            return jsonify({
                "success": False,
                "message": "Valid product price is required"
            }), 400

        if category_id is None or not isinstance(category_id, int):
            return jsonify({
                "success": False,
                "message": "Valid category is required"
            }), 400
        
        result = create_product(data)
        
        return jsonify({
            "success": True,
            "message": "Product created successfully",
            "data": result
        }), 201
        
    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
    

@app.route("/api/orders", methods=['POST'])
def add_order():
    try:
        data = request.json

        if not data:
            return jsonify({
                "success": False,
                "message": "Request body is required"
            }), 400

        customer_name = data.get("customer_name")
        customer_email = data.get("customer_email")
        customer_phone = data.get("customer_phone")

        if not customer_name or not isinstance(customer_name, str):
            return jsonify({
                "success": False,
                "message": "Customer name is required"
            }), 400

        if customer_email is None or not isinstance(customer_email, str):
            return jsonify({
                "success": False,
                "message": "Customer email is required"
            }), 400

        if customer_phone is None or not isinstance(customer_phone, str):
            return jsonify({
                "success": False,
                "message": "Customer phone is required"
            }), 400
        
        result = create_order(data, data.get('products'))
        
        return jsonify({
            "success": True,
            "message": "Order placed successfully",
            "data": result
        }), 201
        
    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


if __name__ == "__main__":
    print("Ecommerce App Starting...")
    app.run(port=8090)