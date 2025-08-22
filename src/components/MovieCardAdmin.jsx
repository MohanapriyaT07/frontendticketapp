import React from "react";

function MovieCardAdmin({ movie, onEdit }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-64 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold mb-2">{movie.movieName}</h3>
        <p><strong>Language:</strong> {movie.language}</p>
        <p>
          <strong>Release Date:</strong>{" "}
          {new Date(movie.releaseDate).toLocaleDateString()}
        </p>
        <p>
          <strong>Show Time:</strong>{" "}
          {movie.showTime ? new Date(movie.showTime).toLocaleTimeString() : "-"}
        </p>
      </div>

      <button
        onClick={() => onEdit(movie)}
        className="mt-2 bg-yellow-500 text-white py-1 rounded hover:bg-yellow-600"
      >
        Edit
      </button>
    </div>
  );
}

export default MovieCardAdmin;
