// src/components/Header.js
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <h2 style={styles.logo}>Red de Apoyo</h2>
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Inicio</Link>
          <Link to="/requests" style={styles.link}>Solicitudes</Link>
          <Link to="/login" style={styles.link}>Iniciar Sesión</Link>
          <Link to="/register" style={styles.button}>Registrarse</Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#007bff",
    padding: "15px 0",
    color: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  },
  nav: {
    display: "flex",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
  button: {
    padding: "8px 15px",
    background: "#28a745",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
