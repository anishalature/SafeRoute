import { useState } from "react";

function ReportUnsafeArea() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✅ Unsafe area report submitted successfully!");
  };

  return (
    <div className="dashboard-page">
      <h1>📍 Report Unsafe Area</h1>

      <p>
        Help keep other women safe by reporting an unsafe location.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Location</label>
          <br />
          <input
            type="text"
            placeholder="Enter unsafe location"
            required
          />
        </div>

        <br />

        <div>
          <label>Reason</label>
          <br />
          <textarea
            placeholder="Describe why this area is unsafe"
            rows="5"
            required
          />
        </div>

        <br />

        <button type="submit">
          Submit Report
        </button>
      </form>

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default ReportUnsafeArea;