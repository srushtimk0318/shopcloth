import React, { useState } from "react";
import "./login.css";
import logo from "./ShopDoor.png";        


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-wrapper">
      <div className="login-container floating">

        {/* LEFT PANEL */}
        <div className="login-left">
          <img src={logo} alt="ShopDoor" className="shopdoor-logo" />

          <h1>Welcome to ShopDoor</h1>
          <p className="tagline">
            Your one-stop digital store<br />
            for selling, managing and growing your business.
          </p>

          <div className="shapes">
            <span></span><span></span><span></span>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="login-right">
          <div className="glass-card glow">

            <h3>USER LOGIN</h3>

            <div className="field">
              <span>👤</span>
              <input
                type="email"
                placeholder="Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <span>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="login-options">
              <label><input type="checkbox" /> Remember me</label>
              <span>Forgot password?</span>
            </div>

            <button className="login-btn pulse">LOGIN</button>

            <p className="stay-logged-out">Stay Logged Out</p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
