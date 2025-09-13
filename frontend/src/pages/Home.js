// src/pages/Home.js
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main style={styles.main}>
        <div style={styles.card}>
          <h1 style={styles.title}>Bienvenido a la Red de Apoyo</h1>
          <p style={styles.text}>
            Esta plataforma conecta a <strong>voluntarios</strong> con{" "}
            <strong>adultos mayores</strong> que necesitan ayuda con tareas
            como compras, medicinas o acompañamiento.
          </p>
          <div style={styles.actions}>
            <a href="/login" style={styles.buttonPrimary}>Iniciar Sesión</a>
            <a href="/register" style={styles.buttonSecondary}>Registrarse</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

const styles = {
  main: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    backgroundColor: "#f4f4f9",
    padding: "20px",
  },
  card: {
    maxWidth: "600px",
    padding: "30px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "28px",
    color: "#333",
    marginBottom: "15px",
  },
  text: {
    fontSize: "18px",
    color: "#555",
    lineHeight: "1.6",
    marginBottom: "25px",
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  buttonPrimary: {
    padding: "12px 20px",
    background: "#007bff",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  buttonSecondary: {
    padding: "12px 20px",
    background: "#28a745",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
