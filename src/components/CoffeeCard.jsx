import React from 'react'
import "./CoffeeCard.css";

const CoffeeCard = ({ name, price, image, votes, rating, popular, available }) => {
  return (
    <div className="coffee-card">
      <div className="coffee-image">
        <img src={image} alt={name} />
        {popular && <span className="popular-badge">Popular</span>} {/* ON IMAGE */}
      </div>
      
      <h3 className="coffee-name">{name}</h3>
      <p className="coffee-price">{price}</p>
      
      {!available && <p className="sold-out">Sold Out</p>} {/* BELOW PRICE */}

      {rating && (
        <p className="coffee-rating">
          ⭐ {rating} {votes ? `(${votes} votes)` : ""}
        </p>
      )}
    </div>
  )
}

export default CoffeeCard;
