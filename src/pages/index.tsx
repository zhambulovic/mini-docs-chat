import Link from "next/link"

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: "20px",
        backgroundColor: "#f0f4f8",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#1e293b" }}>Добро пожаловать!</h1>
      <p style={{ fontSize: "1.2rem", color: "#475569" }}>
        Выберите действие ниже:
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/documents">
          <button
            style={{
              padding: "12px 24px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#4f46e5",
              color: "white",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#4338ca")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4f46e5")}
          >
            Документы
          </button>
        </Link>

        <Link href="/chat">
          <button
            style={{
              padding: "12px 24px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#10b981",
              color: "white",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#10b981")}
          >
            Чат
          </button>
        </Link>
      </div>
    </div>
  );
}
