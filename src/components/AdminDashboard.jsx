import React, { useEffect, useState } from "react";
import api from "../api/api";
import MovieCardAdmin from "./MovieCardAdmin";
import UploadMovie from "./UploadMovie";

function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [editingMovie, setEditingMovie] = useState(null);

  const fetchMovies = () => {
    api
      .get("/admin/getAllMovies")
      .then((res) => setMovies(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleEdit = (movie) => {
    setEditingMovie(movie); // you can show UpdateMovie form with this movie
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>

      {/* Upload Movie */}
      <UploadMovie onUploaded={fetchMovies} />

      {/* Movies list */}
      <div className="flex flex-wrap gap-6 justify-center">
        {movies.map((movie) => (
          <MovieCardAdmin key={movie.movieId} movie={movie} onEdit={handleEdit} />
        ))}
      </div>

      {/* Optional: render UpdateMovie component if editingMovie is set */}
      {/* {editingMovie && <UpdateMovie movie={editingMovie} onUpdated={fetchMovies} />} */}
    </div>
  );
}

export default AdminDashboard;
