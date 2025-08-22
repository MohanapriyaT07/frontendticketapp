import React, { useState } from "react";
import api from "../api/api";

function UploadMovie({ onUploaded }) {
  const [movie, setMovie] = useState({
    movieName: "",
    releaseDate: "",
    showTime: "",
    language: "",
  });

  const [adminId, setAdminId] = useState("");

  const handleChange = (e) => setMovie({ ...movie, [e.target.name]: e.target.value });
  const handleAdminIdChange = (e) => setAdminId(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!adminId) return alert("Enter Admin ID");

    const payload = {
      ...movie,
      showTime: movie.showTime ? `${movie.releaseDate}T${movie.showTime}:00` : null,
    };

    api
      .post(`/admin/${adminId}/uploadmovie`, payload)
      .then(() => {
        alert("Movie uploaded successfully!");
        onUploaded();
        setMovie({ movieName: "", releaseDate: "", showTime: "", language: "" });
        setAdminId("");
      })
      .catch((err) => {
        console.error(err.response);
        alert(err.response?.data?.error || "Upload failed");
      });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow-md rounded mb-6">
      <h2 className="text-xl font-bold mb-4">Upload Movie</h2>

      <input
        type="number"
        placeholder="Admin ID"
        value={adminId}
        onChange={handleAdminIdChange}
        className="w-full p-2 border rounded mb-2"
        required
      />
      <input
        type="text"
        name="movieName"
        placeholder="Movie Name"
        value={movie.movieName}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
        required
      />
      <input
        type="date"
        name="releaseDate"
        value={movie.releaseDate}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
        required
      />
      <input
        type="time"
        name="showTime"
        value={movie.showTime}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
      />
      <input
        type="text"
        name="language"
        placeholder="Language"
        value={movie.language}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
        required
      />

      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        Upload Movie
      </button>
    </form>
  );
}

export default UploadMovie;
