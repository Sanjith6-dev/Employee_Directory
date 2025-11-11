import React from "react";

function EmployeeCard({ name, title, email, imageUrl }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={imageUrl}
        alt={name}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "10px",
        }}
      />
      <h3 style={{ margin: "8px 0" }}>{name}</h3>
      <p style={{ color: "#555", margin: "4px 0" }}>{title}</p>
      <a href={`mailto:${email}`} style={{ color: "#007bff" }}>
        {email}
      </a>
    </div>
  );
}

export default EmployeeCard;
