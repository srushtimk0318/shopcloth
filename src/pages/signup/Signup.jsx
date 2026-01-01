import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../api/axiosInstance"; // ✅ Adjusted for your folder structure
import "./signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error on change
  };

  // Handle form submit
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setError("");

  // 1️⃣ Password validation
  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match");
    setIsSubmitting(false);
    return;
  }

  try {
    // 2️⃣ Check if user already exists (by email)
    const existingUser = await axios.get(
      `/users?email=${formData.email}`
    );

    if (existingUser.data.length > 0) {
      // 🚫 User exists
      setError("User already exists");
      setIsSubmitting(false);
      return;
    }

    // 3️⃣ Create payload
    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    // 4️⃣ Store new user in db.json
    await axios.post("/users", payload);

    // 5️⃣ Success handling
    setSuccess(true);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    // 6️⃣ Redirect after 1 second
    setTimeout(() => navigate("/login"), 1000);

  } catch (err) {
    console.log("AXIOS ERROR:", err);
    console.log("RESPONSE:", err.response);
    console.log("MESSAGE:", err.message);

    setError("Signup failed. Try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="signup-container">
      <div className={`signup-card ${error ? "shake" : ""}`}>
        <img src="/ShopDoor.png" alt="ShopDoor Logo" className="signup-logo" />

        <h2 className="signup-title">Create your account</h2>
        <p className="signup-subtitle">Join ShopDoor and start your journey</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">Signup successful!</p>}

          <button type="submit" className="signup-btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing up..." : "Sign up"}
          </button>
        </form>

        <p className="signup-footer">
          Already have an account? <Link to="/login">Go to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
