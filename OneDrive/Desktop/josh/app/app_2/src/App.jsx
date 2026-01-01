import { useState } from "react"

function App(){
    let [count,setCount]=useState(0)
    function increment(){
        // console.log("incremented")
        setCount(count+1)
    }
    function decrement(){
        // console.log("decremented")
        setCount(count-1)
    }
    return(
        <div className="text-center">
        <h1 className="text-red-700 font-bold text-2xl">Counter application</h1>
        <p>count:{count}</p>
        <button onClick={increment} className="border">Increment</button> <br />
        <button onClick={decrement} className="border">Decrement</button>
        </div>
    )
}
export default App