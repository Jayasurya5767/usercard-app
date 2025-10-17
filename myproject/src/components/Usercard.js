// UserCard.js
import React from "react";

const UserCard = ({ name, age, bio }) => {
  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    width: "250px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "20px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
  };

  const nameStyle = {
    fontSize: "1.5rem",
    color: "#333",
    marginBottom: "10px",
  };

  const ageStyle = {
    fontSize: "1rem",
    color: "#777",
    marginBottom: "10px",
  };

  const bioStyle = {
    fontSize: "1rem",
    color: "#555",
  };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
};

export default UserCard;