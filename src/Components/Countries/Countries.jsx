import React, { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'

                  // destructuring {countriesPromise};
const Countries = ({ countriesPromise }) => {
  const countrisData = use(countriesPromise) // countris data load hocce;
  // console.log(countrisData)// all data pacci.
  const allCountries = countrisData.countries; // sob data theke country gulo ke ber kora hocce.
  // console.log(allCountries); // all country pacci


  return (
    <div>
      <h2 style={{ margin: '20px' }}>All Countries : {allCountries.length}</h2>

      <div className='countries'>
        {allCountries.map(country => (
          <Country key={country.cca3.cca3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;