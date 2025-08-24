import { useState, useEffect } from 'react';
import React from 'react';
import CoffeeCard from './components/CoffeeCard';
import './App.css';

const App = () => {
  const [coffees, setCoffees] = useState([]);
  const [filter, setFilter] = useState("all"); // NEW state for filter

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json")
      .then((res) => res.json())
      .then((data) => setCoffees(data))
      .catch((err) => console.error("Error fetching coffees:", err));
  }, []);

  // Filtered coffee list
  const filteredCoffees =
    filter === "all" ? coffees : coffees.filter((coffee) => coffee.available);

  return (
    <div className="App">
      {/* HEADER */}
      <div className="header">
        <h1>Our Collection</h1>
        <p>
          Introducing our Coffee Collection, a selection of unique coffees from
          different roast types and origins, expertly roasted in small batches
          and shipped fresh weekly.
        </p>
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All Products
          </button>
          <button
            className={filter === "available" ? "active" : ""}
            onClick={() => setFilter("available")}
          >
            Available Now
          </button>
        </div>
      </div>

      {/* COFFEE GRID */}
      <div className="coffee-grid">
        {filteredCoffees.map((coffee) => (
          <CoffeeCard
            key={coffee.id}
            name={coffee.name}
            image={coffee.image}
            price={coffee.price}
            rating={coffee.rating}
            votes={coffee.votes}
            popular={coffee.popular}
            available={coffee.available}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
