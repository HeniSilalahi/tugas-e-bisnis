import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <div style={styles.container}>
        {/* Navbar */}
        <header style={styles.header}>
          <h2 style={styles.logo}>MyWebsite</h2>
          <nav style={styles.nav}>
            <NavLink to="/" style={styles.link} end>
              Home
            </NavLink>
            <NavLink to="/about" style={styles.link}>
              About Us
            </NavLink>
            <NavLink to="/contact" style={styles.link}>
              Contact
            </NavLink>
            <NavLink to="/login" style={styles.link}>
              Login
            </NavLink>
          </nav>
        </header>

        {/* Halaman */}
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#4F46E5",
    color: "white",
    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
  },
  logo: {
    margin: 0,
    fontWeight: "bold",
    fontSize: "1.5rem",
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  link: ({ isActive }) => ({
    color: isActive ? "#FFD700" : "white",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "1rem",
    transition: "0.3s",
  }),
  main: {
    flex: 1,
    overflow: "hidden",
  },
};

export default App;
