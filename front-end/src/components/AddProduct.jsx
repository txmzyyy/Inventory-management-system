import { useState } from "react";
import axios from "axios";

function AddProduct({fetchInventory}) {
  const [form, setForm] = useState({
    barcode: "",
    product_name: "",
    brand: "",
    price: "",
    stock: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:5000/inventory", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });
      alert("Product has been added successfully!");
      setForm({
        barcode: "",
        product_name: "",
        brand: "",
        price: "",
        stock: ""
      });
    } catch (error) {
      console.error("There was an error when adding this product:", error);
      alert("There was an error when adding this product.");
    }
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="barcode"
          placeholder="Barcode"
          value={form.barcode}
          onChange={handleChange}
        />
        <br />
        <input
          name="product_name"
          placeholder="Product Name"
          value={form.product_name}
          onChange={handleChange}
        />
        <br />
        <input
          name="brand"
          placeholder="Brand"
          value={form.brand}
          onChange={handleChange}
        />
        <br />
        <input
          name="price"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={handleChange}
        />
        <br />
        <input
          name="stock"
          placeholder="Stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;