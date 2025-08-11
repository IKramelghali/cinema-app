import ImagBack from "./images/Background.png";
import movies from "./data/movies";
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Pagination from "./components/Pagination";
import AddMovie from "./components/AddMovie";

function CinemaApp() {
  const [currentPage, setCurrentPage] = useState(1);
  const [moviesdata, setMoviesdata] = useState(movies);
  const [filterTitle, setFilterTitle] = useState("");
  
    // Filter movies by title
  const filteredMovies = moviesdata.filter(movie =>
    movie.title.toLowerCase().includes(filterTitle.toLowerCase())
  );

  const moviesPerPage = 3;

  // Calculate indexes for pagination
  const lastIndex = currentPage * moviesPerPage;
  const firstIndex = lastIndex - moviesPerPage;
  const currentMovies = filteredMovies.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);

  // Function to handle adding new movies
  function handleAddMovie(newMovie) {
    setMoviesdata((prevMovies) => [...prevMovies, newMovie]);
    console.log(moviesdata);
    setCurrentPage(1);
    
  }

  return (
    <div
      className="min-h-screen bg-red-700 bg-cover bg-center p-10 text-white"
      style={{ backgroundImage: `url(${ImagBack})` }}
    >
      <div className="flex justify-between items-center mb-4">
        <AddMovie onAdd={handleAddMovie} />

                <input
          type="text"
          placeholder="Search by title..."
          value={filterTitle}
          onChange={e => setFilterTitle(e.target.value)}
          className="p-2 rounded shadow text-black bg-white"
        />
      </div>

      <MovieList movies={currentMovies} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default CinemaApp;
