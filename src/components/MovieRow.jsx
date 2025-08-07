import React from 'react'

function MovieRow({props}) {
  return (
            <tr  className="bg-red-800 border-b">
              <td className=" px-2 py-2">
                <img
                  src={props.poster}
                  alt={props.title}
                  className="w-20 h-auto"
                />
              </td>
              <td className=" px-2 py-2">{props.title}</td>
              <td className=" px-2 py-2">{props.director}</td>
              <td className=" px-2 py-2">{props.time}</td>
              <td className=" px-2 py-2">{props.production}</td>
              <td className=" px-2 py-2">
                <ul className="list-disc list-inside">
                  {props.festivals.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </td>
              <td className=" px-2 py-2">
                <ul className="list-disc list-inside">
                  {props.actors.map((a, i) => (
                    <li key={i}>{a.firstname} {a.lastname} {a.nationality}</li>
                  ))}
                </ul>
              </td>
            </tr>
  )
}

export default MovieRow