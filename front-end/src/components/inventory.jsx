import { useEffect, useState } from "react";
import axios from "axios";

function InventoryList() {
  const [inventory, setInventory] = useState([]);
  const fetchInventory = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:5000/inventory");
      setInventory(response.data);
    } catch (error) {
      console.error("There was an error fetching the inventory:", error);
    }
  };
  const handleEdit = async (item) => {
    const newPrice = prompt("Enter new price:", item.price);
    const newStock = prompt("Enter new stock:", item.stock);
    if (newPrice === null || newStock === null) return;
    try {
      await axios.patch(
        `http://127.0.0.1:5000/inventory/${item.id}`,
        {
          price: Number(newPrice),
          stock: Number(newStock),
        }
      );
      fetchInventory();
    } catch (error) {
      console.error("There was an error updating the product:", error);
    }
  };
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Do you want to delete this product?");
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/inventory/${id}`);
      fetchInventory();
    } catch (error) {
      console.error("There was an error deleting the product:", error);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  return (
    <div>
      <h2>Inventory</h2>
      {inventory.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Barcode</th>
              <th>Product</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.barcode}</td>
                <td>{item.product_name}</td>
                <td>{item.brand}</td>
                <td>{item.price}</td>
                <td>{item.stock}</td>
                <td>
                  <button onClick={() => handleEdit(item)}
                    style={{
                    backgroundColor: "#60728b",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer"}} >Edit Item</button>
                  <button onClick={() => handleDelete(item.id)}style={{ 
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    marginLeft: "10px" }}>Delete Item</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default InventoryList;