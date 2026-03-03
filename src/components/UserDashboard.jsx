function UserDashboard({ onLogout }) {
  return (
    <div className="main-container">
      <div className="dashboard-box">
        <div className="d-flex justify-content-between mb-4">
          <h2>User Dashboard</h2>
          <button className="btn btn-danger" onClick={onLogout}>
            Logout
          </button>
        </div>

        <div className="weather-box">
          <h4>Weather Report</h4>
          <p>🌤 Location: Hyderabad</p>
          <p>🌡 Temperature: 32°C</p>
          <p>💨 Wind: 10 km/h</p>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;