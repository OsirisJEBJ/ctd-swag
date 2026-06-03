import { useState } from 'react';

function AuthForm({ 
  handleCloseAuthForm, 
  handleAuthenticate, 
  isAuthenticating, 
  authError 
}) {
  const [email, setEmail] = useState('dev@test.com');
  const [password, setPassword] = useState('password123');

  function handleSubmit(e) {
    e.preventDefault();
    handleAuthenticate({ email, password });
  }

  if (isAuthenticating) {
    return (
      <>
        <div className="authFormScreen"></div>
        <div className="authForm">
          <p>Authenticating…</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="authFormScreen"></div>

      <form className="authForm">
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {authError && <p className="authError">{authError}</p>}

        <div className="authButtons">
          <button
            disabled={!email || !password}
            type="button"
            onClick={handleSubmit}
          >
            Submit
          </button>

          <button type="button" onClick={handleCloseAuthForm}>
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}

export default AuthForm;
