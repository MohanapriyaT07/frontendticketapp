import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

function UserRegister() {
  const [user, setUser] = useState({ name: "",password: "", phone:"" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/user/register", user)
      .then(() => {
        alert("User registered successfully!");
        navigate("/"); // redirect to login
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Registration failed");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
      {/* Back to login top-right */}
      <div className="absolute top-4 right-4">
        <Link
          to="/"
          className="text-blue-600 font-semibold hover:underline"
        >
          Back to Login
        </Link>
      </div>

      {/* Register card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">User Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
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

            <input
            type="text"
            name="phone"
            placeholder="phone"
            value={user.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
            required
          />


          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
          >
            Register
          </button>
        </form>

        {/* Already have account link */}
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Login here!
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UserRegister;
