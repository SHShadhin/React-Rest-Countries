import React, { use } from 'react';

                  // destructuring {countriesPromise};
const Countries = ({ countriesPromise }) => {
  const countrisData = use(countriesPromise) // countris data load hocce;
  // console.log(countrisData)// all data pacci.
  const allCountries = countrisData.countries; // sob data theke country gulo ke ber kora hocce.
  console.log(allCountries); // all country pacci
  return (
    <div>
      <h2>All Countries : {allCountries.length}</h2>
    </div>
  );
};

export default Countries;