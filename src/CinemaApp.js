import ImagBack from "./images/Background.png";
import movies from "./data/movies";
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Pagination from "./components/Pagination";




function CinemaApp() {
    console.log(movies);
      const [currentPage, setCurrentPage] = useState(1);
      const moviesPerPage = 3;

  // Calculate indexes
  const lastIndex = currentPage * moviesPerPage;
  const firstIndex = lastIndex - moviesPerPage;
  const currentMovies = movies.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(movies.length / moviesPerPage);
    
  return (
    <div className="min-h-screen bg-red-700 bg-cover bg-center p-10 text-white" style={{ backgroundImage: `url(${ImagBack})` }}>
      <div className="flex justify-between items-center mb-4">
        <button className="bg-white text-red-700 font-bold py-2 px-4 rounded shadow">Add Movie</button>
        <input  type="text" placeholder=" search..." className="p-2 rounded shadow text-black bg-white"/>
      </div>
     <MovieList movies={currentMovies}/>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default CinemaApp;
