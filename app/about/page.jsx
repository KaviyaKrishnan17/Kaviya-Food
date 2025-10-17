"use client";

export default function About() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        textAlign: "center",
        padding: "2rem",
        backgroundColor: "#ffeddfff",
      }}
    >
      <h1 style={{ fontSize: "2.2rem", color: "#88194fff", marginBottom: "1rem" }}>
        ABOUT US
      </h1>
      <p style={{ color: "#374151", maxWidth: "650px", marginBottom: "2rem", lineHeight: "1.6" }}>
        At <strong>Food Express</strong>, we believe food is more than just a meal —
        it’s an experience that connects people. Our journey began with a simple idea:
        to make delicious, freshly prepared meals accessible to everyone, anytime.  
      </p>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Barbieri_-_ViaSophia25668.jpg/500px-Barbieri_-_ViaSophia25668.jpg"
        style={{
          width: "420px",
          borderRadius: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      />
    </section>
  );
}
