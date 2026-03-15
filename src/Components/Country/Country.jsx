import React, { useState } from 'react';
import './Country.css'
const Country = ({ country }) => {
  // console.log(country.capital.capital[0])// sob country ke pacci ekta ekta kore
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    // setVisited(true);
    // visit not visit toggling first system 1
    if (visited) {
      setVisited(false)
    } else {
      setVisited(true)
    }

    // visit not visit toggling first system 2
    // setVisited(visited ? false : true);

    // visit not visit toggling first system 3
    // setVisited(!visited)
  }

  return (
    // <div className={`country ${visited ? 'country-visited' : 'not-visited'}`}>
    <div className={`country ${visited && 'country-visited'}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <div>
        <h2 style={{ color: 'green', marginTop: '20px' }}>
          Name : {country.name.common}{' '}
        </h2>
        <p style={{ color: 'teal' }}>Capital : {country.capital.capital[0]} </p>
        <h3>Population : {country.population.population} </h3>

        <p>
          Area : {country.area.area}{' '}
          {country.area.area > 400000 ? 'Big Country' : 'Small Country'}{' '}
        </p>

        <button onClick={handleVisited}>
          {visited ? 'Visited' : 'Not Visited'}
        </button>
      </div>
    </div>
  );
};

export default Country;