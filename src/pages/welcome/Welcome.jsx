import { useEffect, useState } from "react";
import { fetchWelcomeMessage } from "../../services/welcomeService";
import "./Welcome.css";

const Welcome = () => {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const loadWelcome = async () => {
      try {
        const data = await fetchWelcomeMessage();
        setMessage(data?.message || "Welcome to ShopDoor 🚪");
      } catch (error) {
        setMessage("Welcome to ShopDoor 🚀");
      }
    };

    loadWelcome();
  }, []);

  return (
    <div className="welcome-container">
      {/* Logo from public folder */}
      <img
        src="/ShopDoor.png"
        alt="ShopDoor Logo"
        className="welcome-logo"
      />

      <h1 className="welcome-title">{message}</h1>

      <p className="welcome-subtitle">
        React + Vite + Axios | Industry-Level Architecture
      </p>
    </div>
  );
};

export default Welcome;
