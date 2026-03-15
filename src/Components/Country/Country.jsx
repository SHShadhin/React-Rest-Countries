import React from 'react';

const Country = ({ country }) => {
  const countryStyle = {
    display: 'flex', 
    gap: '50px',
    margin: '50px',
    alignItems: 'center'
  }
  console.log(country)// sob country ke pacci ekta ekta kore
  return (
    <div style={countryStyle}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <div>
        <h2 style={{color:'green'}}>Name : {country.name.common} </h2>
        <h3>Population : {country.population.population} </h3>
      </div>
    </div>
  );
};

export default Country;