import { useState } from "react";

function LoginForm({
  handleAuthenticate,
  authError,
  isAuthenticating,
  handleCloseAuthForm
}) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleAuthenticate(formData);
  }

  return (
    <form className="authForm" onSubmit={handleSubmit}>
      <h2>Log in</h2>

      {authError && <p className="authError">{authError}</p>}

      <label>Email</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Password</label>
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={isAuthenticating}>
        {isAuthenticating ? "Logging in..." : "Log in"}
      </button>
      <button type="button" onClick={handleCloseAuthForm}>
            Cancel
          </button>
    </form>
  );
}

export default LoginForm;