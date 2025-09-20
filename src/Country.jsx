import React, { useState } from 'react';

const Country = ({country , handleVisitedCountry ,handleVisitedFlag}) => {
    // console.log(handleVisitedCountry)

    const [visited , setVisited] = useState(false)

     const handleVisited=( )=>{
        setVisited(!visited)
        handleVisitedCountry(country)
    }
    return (
        <div className={`border-red-400 border-2 p-3 rounded-md flex flex-col justify-center items-center gap-2 ${visited &&'bg-red-500'}`}>
            <img className='w-full' src={country.flags.flags.png}></img>
            <p className='text-2xl text-green-500 font-bold'>{country.name.common}</p>
            <p className=' font-bold'>Area:{country.area.area} {country.area.area<2000?"Small Country":"Large Country"}</p>
            <div className='flex gap-2'>
                <button onClick={handleVisited} className='p-2 bg-green-600 rounded-md text-white font-bold'>{visited?"Visited": "Not Visited"}</button>
                <button onClick={()=>{handleVisitedFlag(country.flags.flags.png)}} className='p-2 bg-green-600 rounded-md text-white font-bold'>Flag</button>
                
                
            </div>
        </div>
    );
};

export default Country;