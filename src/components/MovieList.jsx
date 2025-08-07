import React from 'react'
import MovieRow from './MovieRow'

function MovieList({movies}) {
  return (
    <div>
    <table className="w-full table-auto  border-white">
        <thead>
          <tr className="bg-red-900 border-b ">
            <th className=" px-4 py-2">Poster</th>
            <th className=" px-4 py-2">Titre</th>
            <th className=" px-4 py-2">Réalisateur</th>
            <th className=" px-4 py-2">Durée</th>
            <th className=" px-4 py-2">Année</th>
            <th className=" px-4 py-2">Festivals</th>
            <th className=" px-4 py-2">Acteurs</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie, index) => (
            <MovieRow key={index}  props={movie}/>
          ))}
        </tbody>
        </table>
    </div>
  )
}

export default MovieList