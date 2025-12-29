import { useState } from "react";
import "./login.css";
import logo from "./ShopDoor.png";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [stayLoggedOut, setStayLoggedOut] = useState(false);

  return (
    <div className="bg">
      <div className="sparkle"></div>
      <div className="glow-wave"></div>

      <div className="screen">

        {/* LEFT SIDE */}
        <div className="left">
          <img src={logo} className="logo" alt="ShopDoor" />
          <h1>Welcome to <span>ShopDoor</span></h1>
          <p>
            Your one-stop digital store <br />
            for selling, managing and growing your business.
          </p>
          <div className="lines">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="login-glass">
            <h2>USER LOGIN</h2>

            <div className="input">
              <span>👤</span>
              <input type="text" placeholder="Username" />
            </div>

            <div className="input">
              <span>🔒</span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
              />
              <span
                className="eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                👁
              </span>
            </div>

            <div className="row">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <span className="forgot">Forgot password?</span>
            </div>

            <button className="btn">LOGIN</button>

            {/* Stay Logged Out */}
            <p
              className={`stay ${stayLoggedOut ? "active" : ""}`}
              onClick={() => setStayLoggedOut(!stayLoggedOut)}
            >
              Stay Logged Out
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
