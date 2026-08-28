import { Link } from "react-router-dom";

function Profile() {
  return (
    <div className="profile-page">

      <div className="profile-card">

        <h1>👤 My Profile</h1>

        <hr />

        <p><strong>Name:</strong> Demo User</p>

        <p><strong>Email:</strong> demo@gmail.com</p>

        <p><strong>Phone:</strong> 9876543210</p>

        <p><strong>Emergency Contact:</strong> 9876543211</p>

        <br />

        <Link to="/dashboard">
          <button>
            ← Back to Dashboard
          </button>
        </Link>
        <br />
<br />

<Link to="/login">
  <button>
    Logout
  </button>
</Link>

      </div>

    </div>
  );
}

export default Profile;