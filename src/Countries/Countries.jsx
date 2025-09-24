import React, { use, useState } from 'react';
import Country from './Country';
import './countries.css'

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    const countriesArray = countries.countries;
    // console.log(countriesArray);

    const [countryVisited, setCountryVisited] = useState([]);

    const cntryVisited = (country, remove = false) => {

        remove ? setCountryVisited(countryVisited.filter((c) => country.ccn3.ccn3 !== c.ccn3.ccn3))
            : !countryVisited.some(c => c.ccn3.ccn3 === country.ccn3.ccn3) &&
            setCountryVisited([...countryVisited, country]);

        // const newArrCountry = [...countryVisited, country]
        // setCountryVisited(newArrCountry);
    }


    return (
        <div>
            <h3>---- In the Countries ----</h3>
            <p>
                Country Visited - {countryVisited.length}
            </p>
            <div className='visitedName'>
                {
                    countryVisited.map((country) => (
                        <div key={country.ccn3.ccn3}>{country.name.common}</div>
                    ))
                }
            </div>
            <div className='visitedFlag'>
                {
                    countryVisited.map((country) =>
                        <div key={country.ccn3.ccn3} className='visitedFlagCard'>
                            <img src={country.flags.flags.png} alt={country.flags.flags.alt} className='imageBox2' />
                        </div>
                    )
                }
            </div>
            <div className='gridBox'>
                {
                    countriesArray.map((country) => {
                        return <Country cntryVisited={cntryVisited} key={country.ccn3.ccn3} country={country}></Country>
                    })
                }
            </div>
        </div>
    );
};

export default Countries;