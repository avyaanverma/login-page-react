import React, { useState } from "react";

const Login = ({ setToggle }) => {
  const [Form, setForm] = useState({ email: "", password: "" });
  return (
    <div className="login-section">

  <h2>Welcome back</h2>
  <p>Sign in to your account</p>

  <form>

    <div>
      <label>Email</label>
      <input type="email" placeholder="you@example.com" />
    </div>

    <div>
      <label>Password</label>
      <input type="password" placeholder="********" />
    </div>

    <button type="button" onClick={() => setToggle(false)}>
      Sign up
    </button>

  </form>

  <div className="bottom-text">
    Already have an account? <span onClick={() => {
      setToggle(false)
    }}>Sign in</span>
  </div>

</div>
  );
};

export default Login;
