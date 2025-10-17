"use client"; 

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment } from "@/store/slice"; 

export default function Menu() {
  const dispatch = useDispatch();
  const cartCount = useSelector((state) => state.counter.value);

  const products = [
    { name: "Veggie Pizza", price: "₹250", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/500px-Pizza-3007395.jpg" },
    { name: "Cheese Burger", price: "₹150", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/500px-RedDot_Burger.jpg" },
    { name: "Pasta Delight", price: "₹200", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Original_Mac_n_Cheese_.jpg/200px-Original_Mac_n_Cheese_.jpg" },
    { name: "Sushi Platter", price: "₹350", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Sushi_platter.jpg/500px-Sushi_platter.jpg" },
  ];

  return (
    <section style={{ padding: "2rem", minHeight: "80vh", backgroundColor: "#fff7ed", fontFamily: "Poppins, sans-serif", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.2rem", color: "#ea580c", marginBottom: "1.5rem" }}>MENU</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem", justifyItems: "center" }}>
        {products.map((item, index) => (
          <div key={index} style={{ border: "1px solid #ccc", borderRadius: "12px", padding: "1rem", backgroundColor: "#ffffff", width: "220px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <img src={item.img} alt={item.name} style={{ width: "100%", borderRadius: "8px", marginBottom: "10px", height:"100%" }} />
            <h3 style={{ margin: "0.5rem 0", color: "#374151" }}>{item.name}</h3>
            <p style={{ color: "#16a34a", fontWeight: "bold" }}>{item.price}</p>
            <button onClick={() => dispatch(increment())} style={{ marginTop: "10px", padding: "0.5rem 1rem", backgroundColor: "#ea580c", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "2rem", fontSize: "1.2rem", fontWeight: "bold", color: "#16a34a" }}>
        Items in Cart: {cartCount}
      </div>
    </section>
  );
}
