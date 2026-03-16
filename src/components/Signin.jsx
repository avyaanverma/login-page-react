import React, { useState } from "react";

const Signin = ({ setToggle }) => {
  const [Form, setForm] = useState({ fullname: "", email: "", password: "" });

  return (
      <div className="login-section">

      <h2>Create account</h2>
      <p>Join us today</p>

      <form>
        <div>
          <label>Full Name</label>
          <input
            type="fullname"
            placeholder="John Doe"
            value={Form.email}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={Form.email}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={Form.password}
          />
        </div>

        <button type="button">
          Sign in
        </button>

      </form>

      <div className="bottom-text">
        Don't have an account? 
        <span onClick={()=>{
          setToggle(false)
        }}> Sign up</span>
      </div>

    </div>

  );
};

export default Signin;
