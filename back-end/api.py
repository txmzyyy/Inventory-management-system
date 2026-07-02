import requests

API_URL = "https://world.openfoodfacts.org/api/v0/product"

def fetch_product(barcode):
    try:
        url = f"{API_URL}/{barcode}.json"
        response = requests.get(url, timeout=5)
        if response.status_code != 200:
            return None
        data = response.json()
        if data.get("status") != 1:
            return None
        product = data.get("product", {})
        return {
            "barcode": barcode,
            "status": data.get("status"),
            "product": {
                "product_name": product.get("product_name"),
                "brands": product.get("brands"),
                "ingredients_text": product.get("ingredients_text"),
                "quantity": product.get("quantity"),
                "image_url": product.get("image_url")
            }
        }

    except requests.exceptions.RequestException:
        return None