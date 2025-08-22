import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

function UserLogin() {
  const [user, setUser] = useState({ name: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/user/login", user) // API call
      .then((res) => {
        alert("Login successful!");
        // save user info to localStorage if needed
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/movies"); // redirect to movie list page
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Login failed");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
      {/* Admin login top-right */}
      <div className="absolute top-4 right-4">
        <Link
          to="/admin/login"
          className="text-blue-600 font-semibold hover:underline"
        >
          Admin Login
        </Link>
      </div>

      {/* Login card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">User Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="name"
            name="name"
            placeholder="name"
            value={user.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {/* Register link */}
        <p className="mt-4 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/user/register" className="text-blue-600 hover:underline">
            Register here!
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
