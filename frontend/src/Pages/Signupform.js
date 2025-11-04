import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Signupform = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const toggleForm = (e) => {
    if (e) e.preventDefault();
    setIsSignUp(!isSignUp);
    setFormData({ name: "", email: "", password: "" });
    setErrors({});
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (isSignUp && !formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      if (isSignUp) {
        const response = await axios.post("http://localhost:5000/api/users/register", formData);
        if (response.data.success) {
          toast.success("Registration Successful");
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("userID", response.data.id);

          navigate("/");
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post("http://localhost:5000/api/users/login", formData);
        if (response.data.success) {
          toast.success("Login Successful");
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("userID", response.data.id);
          navigate("/");
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(
        "Error during form submission:",
        error.response ? error.response.data : error
      );
      toast.error(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  }; // ✅ Fixed missing closing brace here

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm shadow-lg rounded-lg p-6 bg-white border border-gray-100">
        {isSignUp ? (
          <form onSubmit={handleSubmit}>
            <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center tracking-wider">
              Sign Up
            </h2>

            <div className="mb-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-black outline-none ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-black outline-none ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="mb-4">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-black outline-none ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md text-sm uppercase tracking-widest"
            >
              Create Account
            </button>

            <p className="mt-4 text-center text-xs text-gray-600">
              Already have an account?{" "}
              <a href="#" onClick={toggleForm} className="text-black font-medium">
                Sign In
              </a>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center tracking-wider">
              Login
            </h2>

            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-black outline-none ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="mb-4">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-black outline-none ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md text-sm uppercase tracking-widest"
            >
              Sign In
            </button>

            <p className="mt-4 text-center text-xs text-gray-600">
              Don’t have an account?{" "}
              <a href="#" onClick={toggleForm} className="text-black font-medium">
                Sign Up
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Signupform;
