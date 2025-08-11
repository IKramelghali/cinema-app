import React, { useState, useRef } from "react";

export default function AddMovieModal({ onAdd }) {
  const [isOpen, setIsOpen] = useState(false);

  const titleRef = useRef();
  const directorRef = useRef();
  const timeRef = useRef();
  const productionRef = useRef();
  const posterRef = useRef();
  const festivalsRef = useRef();
  const actorsRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {
      title: titleRef.current.value,
      director: directorRef.current.value,
      time: parseInt(timeRef.current.value, 10),
      production: parseInt(productionRef.current.value, 10),
      poster: posterRef.current.value,
      festivals: festivalsRef.current.value.split(",").map(f => f.trim()),
      actors: actorsRef.current.value.split(",").map(name => {
        const [firstname, lastname] = name.trim().split(" ");
        return { firstname, lastname, nationality: "" };
      }),
    };
    onAdd(newMovie);
    setIsOpen(false);
  };

  return (
    <>
      {/* Add Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md"
      >
      Add Movie
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white text-black rounded-lg w-full max-w-lg shadow-lg">
            <div className="flex justify-between items-center border-b p-4">
              <h2 className="text-xl font-bold">Add New Movie</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-gray-800">✖</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <input ref={titleRef} placeholder="Title" className="w-full p-2 border rounded" required />
              <input ref={directorRef} placeholder="Director" className="w-full p-2 border rounded" required />
              <input ref={timeRef} type="number" placeholder="Duration (min)" className="w-full p-2 border rounded" required />
              <input ref={productionRef} type="number" placeholder="Production Year" className="w-full p-2 border rounded" required />
              <input ref={posterRef} placeholder="Poster URL" className="w-full p-2 border rounded" required />
              <input ref={festivalsRef} placeholder="Festivals (comma separated)" className="w-full p-2 border rounded" />
              <input ref={actorsRef} placeholder="Actors (Firstname Lastname, ...)" className="w-full p-2 border rounded" />

              <div className="flex justify-end gap-2 pt-4 border-t">
                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
