import { useEffect, useState } from "react";
import axios from "axios";
import InventoryList from "./components/inventory";
import AddProduct from "./components/AddProduct";
import ImportProduct from "./components/ImportProduct";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Management System</h1>
      <ImportProduct />
      <AddProduct />
      <InventoryList />
    </div>
  );
}

export default App;