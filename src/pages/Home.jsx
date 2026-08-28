import "../index.css";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-text">

          <span className="tag">
            Women's Safety Platform
          </span>

          <h1>
            Your Journey.
            <br />
            Our Priority.
          </h1>

          <p>
            SafeRoute AI helps women travel confidently by providing
            intelligent route suggestions, emergency SOS support,
            and community-powered safety reporting.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              Learn More
            </button>
            

          </div>

        </div>



        <div className="hero-image">

          <div className="circle">

            🗺️
            <img
  src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
  alt="Women's Safety"
  width="250"
/>

          </div>

        </div>

      </section>



      {/* ================= FEATURES ================= */}

      <section className="features">

        <div className="card">

          <h3>🛡️ Smart Safe Routes</h3>

          <p>
            AI recommends safer routes based on
            available safety information.
          </p>

        </div>



        <div className="card">

          <h3>🚨 Instant SOS</h3>

          <p>
            Send emergency alerts with your location
            in just one tap.
          </p>

        </div>



        <div className="card">

          <h3>📍 Community Reports</h3>

          <p>
            View and report unsafe locations to
            help other women travel safely.
          </p>

        </div>

      </section>



      {/* ================= STATS ================= */}

      <section className="stats">

        <div className="stat-box">
          <h2>5000+</h2>
          <p>Safe Routes</p>
        </div>

        <div className="stat-box">
          <h2>1200+</h2>
          <p>Safety Reports</p>
        </div>

        <div className="stat-box">
          <h2>24/7</h2>
          <p>Emergency Support</p>
        </div>

      </section>



      {/* ================= ABOUT ================= */}

      <section className="about">

        <h2>
          Why Choose SafeRoute?
        </h2>

        <div className="about-grid">

          <div>✔ AI Powered Navigation</div>

          <div>✔ Emergency SOS</div>

          <div>✔ Community Reporting</div>

          <div>✔ Secure & Reliable</div>

        </div>

      </section>



      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <h3>SafeRoute AI</h3>

        <p>
          Smart Women's Safety Platform
        </p>

        <p>
          support@saferoute.com
        </p>

        <p>
          © 2026 SafeRoute AI. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;