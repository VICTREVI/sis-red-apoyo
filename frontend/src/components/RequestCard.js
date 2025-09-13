// src/components/RequestCard.js
export default function RequestCard({ request }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{request.title}</h3>
      <p style={styles.description}>{request.description}</p>
      <p><strong>Estado:</strong> {request.status}</p>
      <p><strong>Usuario:</strong> {request.user?.name}</p>
      <small style={styles.date}>
        {new Date(request.createdAt).toLocaleDateString()}
      </small>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  title: {
    margin: "0 0 10px 0",
    color: "#007bff",
  },
  description: {
    margin: "0 0 10px 0",
    fontSize: "15px",
  },
  date: {
    color: "#666",
    fontSize: "13px",
  },
};
