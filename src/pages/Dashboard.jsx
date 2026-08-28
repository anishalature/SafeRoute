import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard-page">

      <div className="dashboard-header">
        <div>
          <h1>Welcome to SafeRoute AI 👋</h1>
          <p>Your safety dashboard</p>
        </div>

        <Link to="/profile" className="profile-btn">
          My Profile
        </Link>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>🛡️ Safe Routes</h2>
          <p>
            Find safer routes and travel with confidence.
          </p>
          <button>Explore Routes</button>
        </div>

        <div className="dashboard-card">
          <h2>🚨 Emergency SOS</h2>
          <p>
            Quickly access emergency support when needed.
          </p>
          <Link to="/sos" className="profile-btn">
          🚨 Emergency SOS
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>📍 Safety Reports</h2>
          <p>
            View safety information and community reports.
          </p>
          <Link to="/report-unsafe-area" className="profile-btn">
          📍 View Reports
          </Link>
        
        </div>
         <div className="dashboard-card">
          <h2>📞 Emergency Contacts</h2>
          <p>
           Quickly access your emergency contacts.
          </p>

          <Link to="/emergency-contacts" className="profile-btn">
          📞 View Contacts
          </Link>
        </div>
        <div className="dashboard-card">
        <h2>🛡️ Safety Tips</h2>
         <p>
          Learn simple tips to stay safe while travelling.
         </p>

  <Link to="/safety-tips" className="profile-btn">
    🛡️ View Safety Tips
  </Link>
</div>
      </div>

      <div className="dashboard-info">

        <h2>Your Safety</h2>

        <div className="info-grid">

          <div>
            <h3>5000+</h3>
            <p>Safe Routes</p>
          </div>

          <div>
            <h3>1200+</h3>
            <p>Safety Reports</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Support</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;