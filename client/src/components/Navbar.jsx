
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function Navbar() {
  const { books } = useReadingList();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        My Library
      </Link>

      <div style={styles.links}>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        <Link to="/book-space" style={styles.link}>Book Space</Link>

        <span style={styles.count}>
          Reading List: {books.length}
        </span>

        {token && (
          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 30px",
    backgroundColor: "#1e293b",
    color: "white",
    flexWrap: "wrap",
    gap: "15px",
  },
  logo: {
    color: "white",
    fontSize: "22px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    flexWrap: "wrap",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
  count: {
    color: "#38bdf8",
    fontWeight: "bold",
  },
  button: {
    padding: "8px 14px",
    cursor: "pointer",
    border: "none",
    borderRadius: "5px",
  },
};

export default Navbar;
