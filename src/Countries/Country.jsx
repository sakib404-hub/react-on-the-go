import React, { useState } from 'react';
import './countries.css'

const Country = ({ country, cntryVisited }) => {

    const arrCpital = country.capital.capital.join('');
    // console.log(arrCpital)

    const imgUrl = country.flags.flags.png;
    const imgAlt = country.flags.flags.alt;
    const population = country.population.population;

    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(visited ? false : true);
        visited ? cntryVisited(country, true) : cntryVisited(country);
    }

    return (
        <div className='flags'>
            <div className='imageBox'>
                <img src={imgUrl} alt={imgAlt} className='image' />
            </div>
            <p>Name : {country.name.common}</p>
            <p>Capital : {arrCpital}</p>
            <p>{population > 300000 ? 'Big Country' : 'Small Country'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default Country;