from flask import Flask, jsonify, request
from inventory import inventory

app = Flask(__name__)

@app.route("/")
def home():
    return {"message": "Inventory Management API is up and running!"}

@app.route("/inventory", methods=["GET"])
def get_inventory():
    return jsonify(inventory)

@app.route("/inventory/<int:item_id>", methods=["GET"])
def get_inventory_item(item_id):
    for item in inventory:
        if item["id"] == item_id:
            return jsonify(item), 200
    return jsonify({"error": "Product not found"}), 404

@app.route("/inventory", methods=["POST"])
def add_inventory_item():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    new_item = {
        "id": len(inventory) + 1,
        "barcode": data.get("barcode"),
        "product_name": data.get("product_name"),
        "brand": data.get("brand"),
        "price": data.get("price"),
        "stock": data.get("stock")
    }
    inventory.append(new_item)
    return jsonify(new_item), 201

if __name__ == "__main__":
    app.run(debug=True)