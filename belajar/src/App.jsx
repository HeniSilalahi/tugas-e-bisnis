import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]); // state untuk menampung data user

  // useEffect dipakai untuk fetch data dari API saat komponen pertama kali dimuat
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Terjadi kesalahan:", error));
  }, []);

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#333",
        }}
      >
        📋 Daftar Pengguna
      </h1>

      {users.length === 0 ? (
        <p style={{ textAlign: "center", color: "#555" }}>Loading data...</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              borderCollapse: "collapse",
              margin: "0 auto",
              width: "90%",
              maxWidth: "800px",
              backgroundColor: "white",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#007bff", color: "white" }}>
                <th style={thStyle}>No</th>
                <th style={thStyle}>Nama</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Kota</th>
                <th style={thStyle}>Telepon</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#e8f0ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      index % 2 === 0 ? "#f9f9f9" : "#ffffff")
                  }
                >
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={tdStyle}>{user.name}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>{user.address.city}</td>
                  <td style={tdStyle}>{user.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Gaya tabel agar rapi
const thStyle = {
  padding: "12px 15px",
  textAlign: "left",
  fontWeight: "600",
  borderBottom: "2px solid #0056b3",
};

const tdStyle = {
  padding: "10px 15px",
  textAlign: "left",
  color: "#333",
  borderBottom: "1px solid #ddd",
};

export default App;
