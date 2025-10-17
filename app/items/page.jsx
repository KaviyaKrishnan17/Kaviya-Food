"use client"; 

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "@/store/slice";

export default function ItemsPage() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        backgroundColor: "#fff7ed",
        fontFamily: "Poppins, sans-serif",
        padding: "2rem",
      }}
    >
      <h1 style={{ color: "#ea580c", fontSize: "2.2rem", marginBottom: "1rem" }}>
        Add your Food!
      </h1>

      <h2 style={{ fontSize: "2rem", color: "#374151", marginBottom: "1.5rem" }}>
        Count: {count}
      </h2>

      <div>
        <button
          onClick={() => dispatch(increment())}
          style={{
            margin: "0.5rem",
            padding: "0.6rem 1rem",
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          + Increment
        </button>

        <button
          onClick={() => dispatch(decrement())}
          style={{
            margin: "0.5rem",
            padding: "0.6rem 1rem",
            backgroundColor: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          - Decrement
        </button>

        <button
          onClick={() => dispatch(reset())}
          style={{
            margin: "0.5rem",
            padding: "0.6rem 1rem",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
