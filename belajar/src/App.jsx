import React, { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // useEffect pertama → dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    console.log("Komponen pertama kali dimuat");
  }, []); // hanya dijalankan sekali (saat render pertama)

  // useEffect kedua → dijalankan setiap kali 'count' berubah
  useEffect(() => {
    if (count > 0) {
      console.log(`Tombol ditekan ${count} kali`);
    }
  }, [count]); // hanya berjalan ketika count berubah

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h1>Contoh useEffect</h1>
      <h2>Hitung Tombol</h2>
      <p>Nilai saat ini: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Tambah
      </button>
    </div>
  );
}

export default App;
