"use client"; 

export default function Home() {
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
        backgroundColor: "#ffe9d2ff",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#e44414ff", marginBottom: "1rem" }}>
        WELCOME TO FOOD EXPRESS
      </h1>
      <p style={{ color: "#374151", maxWidth: "600px", marginBottom: "2rem" }}>
      Freshly prepared dishes from your favorite eateries, delivered fast and hot.
      </p>
      <img
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600"
        style={{ width: "400px", borderRadius: "10px"}}
      />
    </section>
  );
}
