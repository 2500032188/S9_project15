function Login({ onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;
    onLogin(username, password);
  };

  return (
    <div className="main-container">
      <div className="card-box">
        <h2 className="mb-4">Login Page</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="form-control mb-3"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            required
          />
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
        
      </div>
    </div>
  );
}

export default Login;