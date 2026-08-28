function SafetyTips() {
  return (
    <div className="dashboard-page">
      <h1>🛡️ Safety Tips</h1>

      <p>Follow these tips to stay safe while travelling.</p>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>🚶 Stay Alert</h2>
          <p>
            Stay aware of your surroundings and avoid using your phone
            while walking alone.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>📱 Keep Your Phone Ready</h2>
          <p>
            Keep your phone charged and make sure emergency contacts
            are easily available.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>🌙 Avoid Unsafe Areas</h2>
          <p>
            Avoid isolated areas, especially at night, and choose
            well-lit routes.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>👥 Stay Connected</h2>
          <p>
            Tell someone you trust about your travel plans and
            location.
          </p>
        </div>

      </div>
    </div>
  );
}

export default SafetyTips;