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
      <h2>Import Product (From OpenFoodFacts)</h2>
      <input
        type="text"
        placeholder="Enter barcode"
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
      />
      <button onClick={handleImport}>Import</button>
    </div>
  );
}

export default ImportProduct;