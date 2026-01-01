import { useState } from "react"

function Counter(){
    let[count,setCount]=useState(0)
    function increment(){
        setCount((prev)=>prev+1)


    }
    function decrement(){
        setCount((prev)=>prev-1)
    }

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
        </div>
    )
}
export default Counter