import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

function AdminLogin() {
  const [admin, setAdmin] = useState({ name: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/admin/login", admin) // replace with your actual admin login endpoint
      .then((res) => {
        alert("Admin login successful!");
        localStorage.setItem("admin", JSON.stringify(res.data));
        navigate("/admin/dashboard"); // redirect to admin dashboard
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Login failed");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Admin Name"
            value={admin.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={admin.password}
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

        {/* Back to user login link */}
        <p className="mt-4 text-center text-gray-600">
          Back to{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            User Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
