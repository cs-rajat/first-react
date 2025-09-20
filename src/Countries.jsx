import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({promise}) => {
    const countries = use(promise)
    // console.log(countries)

    const [visitedCountry,setVisitedCountry] = useState([])
    const [visitedFlag,setVisitedFlag] = useState([])

    const handleVisitedFlag = (flag)=>{
        console.log("added flag",flag)
        const newVisitedFlag =[...visitedFlag,flag]
        setVisitedFlag(newVisitedFlag)
    }
   

    const handleVisitedCountry =(country)=>{
        console.log('Click visited',country)
        const newVisitedCountries = [...visitedCountry ,country]
        setVisitedCountry(newVisitedCountries)
    }
   
   

    return (
        <div className='max-w-11/12 mx-auto'>
            
            <h1 className='text-4xl text-center text-red-600 font-bold underline mb-10'>All Countries: {countries.countries.length}</h1>
            <h2 className='text-xl my-2 font-semibold'>Visited Country:{visitedCountry.length}</h2>
            <h2 className='text-xl my-2 font-semibold'>Visited Country Flag:{visitedFlag.length}</h2>
            <div className='flex w-[150px] gap-2 my-2'>
                {
                    visitedFlag.map((flag,index)=><img key={index} src={flag}></img>)
                }
            </div>

            <div className='grid grid-cols-3 gap-3'>
                 {
                countries.countries.map((country, index)=><Country key={index} country={country} handleVisitedFlag={handleVisitedFlag}  handleVisitedCountry={handleVisitedCountry}></Country>) 
                 }
            </div>
           
        </div>
    );
};

export default Countries;