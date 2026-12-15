import React from "react"
import "./Cards.css"

const Cards = ({ characterData }) => {
  return (
    <div className="cards-container">
      {characterData.map((char) => (
        <div className="card" key={char.uid}>
          <img
            src={char.image}
            alt={char.name}
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = "https://via.placeholder.com/200x220?text=No+Image"
            }}
          />
          <h2>{char.name}</h2>
          <p>{char.info}</p>
        </div>
      ))}
    </div>
  )
}

export default Cards