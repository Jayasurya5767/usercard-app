import React from "react";
import UserCard from "./UserCard";

function App() {
  return (
    <div>
      <UserCard
        name="Jaya Surya"
        age={21}
        bio="A passionate developer who loves exploring React and SQL."
      />
    </div>
  );
}

export default App;