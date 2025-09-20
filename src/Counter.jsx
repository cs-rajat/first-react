import { useState } from "react"

export default function Counter(){
     const [count , setCount] =useState(0)

     function handleCount(){
        setCount(count+1)
     }
     function handleC(){
        setCount(count-1)
     }
     function handle(){
        setCount(0)
     }

    return(
        <div className="max-w-6xl h-screen mx-auto flex flex-col justify-center items-center">
           <div className=" border rounded-md p-10 space-y-5">
             <h1 className="text-4xl font-bold">Count:{count}</h1>
            <div className="flex gap-2">
            <button onClick={handleCount} className=" border p-1 bg-blue-200 rounded-lg">UP</button>
            <button onClick={handleC} className=" border p-1 bg-blue-200 rounded-lg">Down</button>
            <button onClick={handle} className=" border p-1 bg-blue-200 rounded-lg">Reset</button>
            </div>
           </div>
        </div>
    )
}