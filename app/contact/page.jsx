"use client";

export default function Contact() {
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
        background: "linear-gradient(135deg, #ffd9aeff, #fff9f2ff)",
      }}
    >
      <h1
        style={{
          fontSize: "2.2rem",
          color: "#f38a34ff",
          marginBottom: "1rem",
        }}
      >
        CONTACT US
      </h1>

      <p
        style={{
          color: "#1c1c1cff",
          maxWidth: "600px",
          marginBottom: "1.5rem",
          lineHeight: "1.6",
        }}
      >
        Have questions, feedback, or partnership ideas? We’d love to hear from
        you! Our support team is here to help you 24/7.
      </p>

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "1.5rem 2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginBottom: "2rem",
          width: "280px",
        }}
      >
        <p
          style={{
            color: "#2a2a2dff",
            fontWeight: "bold",
            margin: "0.3rem 0",
          }}
        >
          support@foodexpress.com
        </p>
        <p
          style={{
            color: "#da9b7cff",
            fontWeight: "bold",
            margin: "0.3rem 0",
          }}
        >
          ☎️ +91 98765 43210
        </p>
      </div>

      <p
        style={{
          marginTop: "1.5rem",
          color: "#13162dff",
          fontSize: "0.95rem",
        }}
      >
        We’ll get back to you within 24 hours. Thank you for reaching out! 
      </p>
    </section>
  );
}
