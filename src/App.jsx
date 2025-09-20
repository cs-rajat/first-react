import { Suspense } from 'react'
import './App.css'
import Countries from './Countries'

function App() {

  const fetchCountries = async() =>{
    const res = await fetch('https://openapi.programming-hero.com/api/all')
    return res.json()
  }
  const promise = fetchCountries()
  // console.log(promise)
  return (
    <>
     <Suspense fallback={<h1>Loading Data...</h1>}>
        <Countries promise={promise}></Countries>
     </Suspense>

    </>
  )
}

export default App
