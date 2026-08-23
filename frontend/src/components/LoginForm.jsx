function LoginForm({
  email,
  password,
  loginError,
  loggingIn,
  setEmail,
  setPassword,
  handleLogin,
}) {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">CP</div>

        <h1>Career Portal</h1>

        <p className="login-description">
          Sign in to discover career opportunities.
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="loginEmail">Email</label>

          <input
            id="loginEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
          />

          <label htmlFor="loginPassword">Password</label>

          <input
            id="loginPassword"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          <button
            className="login-button"
            type="submit"
            disabled={loggingIn}
          >
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {loginError && <p className="login-error">{loginError}</p>}
      </div>
    </div>
  );
}

export default LoginForm;   