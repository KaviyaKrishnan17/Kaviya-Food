"use client";
import React, { useState } from "react";

export default function User() {
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState({ name: "", message: "", rating: 0 });

  const getUsers = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.slice(0, 5)));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback({ ...feedback, [name]: value });
  };

  const handleStar = (num) => {
    setFeedback({ ...feedback, rating: num });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback!");
    setFeedback({ name: "", message: "", rating: 0 });
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>USERS</h2>

      <button onClick={getUsers}>Get Users</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>

      <h2>FEEDBACK FORM</h2>
      <div
        style={{
          display: "inline-block",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          marginTop: "10px",
        }}
      >
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={feedback.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
          />
          <br />
          <textarea
            name="message"
            value={feedback.message}
            onChange={handleChange}
            placeholder="Your Message"
            required
            style={{
              marginBottom: "10px",
              padding: "5px",
              width: "200px",
              height: "80px",
            }}
          />
          <br />
          <div>
            {[1, 2, 3, 4, 5].map((num) => (
              <span
                key={num}
                onClick={() => handleStar(num)}
                style={{
                  cursor: "pointer",
                  color: num <= feedback.rating ? "orange" : "gray",
                  fontSize: "20px",
                }}
              >
                ★
              </span>
            ))}
          </div>
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
