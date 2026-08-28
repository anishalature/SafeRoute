import React, { useState } from "react";

function SOS() {
  const [message, setMessage] = useState("");

  const handleSOS = () => {
    setMessage("🚨 Emergency alert activated!");
  };

  return (
    <div className="sos-page">
      <h1>Emergency SOS</h1>

      <p>
        If you are in danger, press the button below to activate emergency help.
      </p>

      <button onClick={handleSOS}>
        🚨 SOS
      </button>

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default SOS;