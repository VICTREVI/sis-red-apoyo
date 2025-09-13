// src/components/Footer.js
export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>&copy; {new Date().getFullYear()} Red de Apoyo - Todos los derechos reservados</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "40px",
    backgroundColor: "#f8f9fa",
    padding: "20px",
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
    borderTop: "1px solid #ddd",
  },
};
