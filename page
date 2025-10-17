import React, { useState } from "react";

const ChildA = ({ onMessageChange }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    onMessageChange(inputValue);
    setInputValue("");
  };

  return (
    <div
      style={{
        flex: 1,
        border: "1px solid #2196f3",
        padding: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Child A (Sender)</h3>
      <input
        type="text"
        placeholder="Type message..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSend} style={{ marginLeft: "10px" }}>
        Send
      </button>
    </div>
  );
};

export default ChildA;