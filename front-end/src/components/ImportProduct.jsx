import { useState } from "react";
import axios from "axios";

function ImportProduct({fetchInventory}) {
  const [barcode, setBarcode] = useState("");
  const handleImport = async () => {
    if (!barcode) return alert("Please enter a barcode");
    try {
      await axios.post(
        `http://127.0.0.1:5000/inventory/import/${barcode}`
      );
      alert("Product has been imported successfully!");
      setBarcode("");
    } catch (error) {
      console.error("There was an error when importing this product:", error);
      alert("There was an error when importing this product.");
    }
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <h2>Import a Product (From OpenFoodFacts)</h2>
      <input
        type="text"
        placeholder="Enter barcode"
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
        style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            margin: "5px"
            }}
      />
      <button onClick={handleImport}
      style={{
        backgroundColor: "#60728b",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "6px",
        cursor: "pointer"}}>Import Product</button>
    </div>
  );
}

export default ImportProduct;