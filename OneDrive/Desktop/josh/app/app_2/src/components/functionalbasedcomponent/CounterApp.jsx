import { useEffect, useState } from "react"

function Counter(){
    const[count,setCount]=useState(0)
    useEffect(()=>{
        // console.log("useeffect rendering...")
        let id=setInterval(()=>{
            console.log("timer is running")
            setCount((prev)=>prev+1)
        },1000)
        return ()=>{clearInterval(id)}
    },[])
    const increment=()=>{
        setCount((prev)=>prev+1)
    }
     const decrement=()=>{
        setCount((prev)=>prev-1)
    }
    console.log("rendering.........")
    return(
        <div>
            <h1>count:{count}</h1>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        </div>
        
    )
}
export default Counter


export function Toggle(){
    const[display,setdisplay]=useState(true)
    const handleclick=()=>{
        setdisplay((prev)=>!prev)
    }
    return(
        <div>
            {display?<Counter/>:"counter app is disabled"}
            <button onClick={handleclick}>{display?"hide":"show"}</button>
        </div>
    )
}