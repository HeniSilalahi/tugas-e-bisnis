import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const tambahCount = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1 style={{ marginBottom: "5px" }}>Counter App</h1>
      <p style={{ marginTop: "0px", fontSize: "18px" }}>Jumlah klik: {count}</p>
      <button
        onClick={tambahCount}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
        }}
      >
        Tambah
      </button>
    </div>
  );
}

export default App;
