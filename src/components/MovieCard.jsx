function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-64">
      <h3 className="text-xl font-bold mb-2">{movie.movieName}</h3>
      {/* No director field available */}
      <p><strong>Language:</strong> {movie.language}</p>
      <p>
        <strong>Release Date:</strong>{" "}
        {new Date(movie.releaseDate).toLocaleDateString()}
      </p>
      <button className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700">
        Book Ticket
      </button>
    </div>
  );
}


export default MovieCard;
