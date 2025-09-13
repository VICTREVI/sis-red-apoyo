// src/pages/Requests.js
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RequestCard from "../components/RequestCard";

export default function Requests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/requests")
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch((err) => console.error("Error al obtener solicitudes", err));
  }, []);

  return (
    <>
      <Header />
      <main style={styles.main}>
        <h2 style={styles.title}>Solicitudes de Ayuda</h2>
        {requests.length > 0 ? (
          requests.map((req) => <RequestCard key={req.id} request={req} />)
        ) : (
          <p style={styles.empty}>No hay solicitudes disponibles.</p>
        )}
      </main>
      <Footer />
    </>
  );
}

const styles = {
  main: {
    maxWidth: "800px",
    margin: "30px auto",
    padding: "20px",
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#333",
  },
  empty: {
    textAlign: "center",
    color: "#666",
    marginTop: "30px",
  },
};
