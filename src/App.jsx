import React, { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "home") return "Home";
    if (page === "about") return "About Us";
    if (page === "contact") return "Kontak";
    if (page === "login") return "Login";
  };

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      display: "flex",
      flexDirection: "column",
      background: "#f5f5f5",
    }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        justifyContent: "center",
        gap: "25px",
        padding: "20px 0",
        background: "#ffffff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About Us</button>
        <button onClick={() => setPage("contact")}>Kontak</button>
        <button onClick={() => setPage("login")}>Login</button>
      </nav>

      {/* ISI HALAMAN DI TENGAH FULL SCREEN */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "40px",
        fontWeight: "bold",
        textAlign: "center",
      }}>
        {renderPage()}
      </div>

    </div>
  );
}

export default App;
