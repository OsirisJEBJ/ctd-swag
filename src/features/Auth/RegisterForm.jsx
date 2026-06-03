import { useState } from "react";
function RegisterForm({
  handleRegister,
  authError,
  isAuthenticating,
  handleCloseAuthForm
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleRegister(formData);
  }

  return (
    <form className="authForm" onSubmit={handleSubmit}>
      <h2>Create Account</h2>

      {authError && <p className="authError">{authError}</p>}

      <label>First Name</label>
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        required
      />

      <label>Last Name</label>
      <input
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        required
      />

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
        {isAuthenticating ? "Registering..." : "Register"}
      </button>
        <button type="button" onClick={handleCloseAuthForm}>
            Cancel
            </button>
    </form>
  );
}

export default RegisterForm;