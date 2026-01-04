import { useEffect, useState } from "react"

function Stopwatch(){
    const[count,setCount]=useState(0)
    const[start,setstart]=useState(false)
    // console.log("rendering...")
    let Id
    console.log("intializaton",Id)
    const handleclick=()=>{
        setstart(true)
        // setCount((prev)=>prev+1)
        
        }
        const OnStop=()=>{
            setstart(false)
            // console.log(Id,"iddd")
            // clearInterval(Id)
        }
    useEffect(()=>{
        let TimerId
        // console.log("useeffect rendering...")
        if(start){
             TimerId=setInterval(()=>{
                console.log(TimerId,"timerid sett")
        //     // console.log("updating",Id)
            setCount((prev)=>prev+1)
        },1000)
        console.log(TimerId)
        }
       return ()=>{
        console.log(TimerId,"remove timer id")
        clearInterval(TimerId)
       }
    //     let Id
    // console.log("intializaton",Id)

    },[start])
    return(
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",marginTop:"15%",flexDirection:"column"}}>
            <h2>count:{count}</h2> 
           <div>
             <button className="border-2 border-solid p-2" onClick={handleclick}>start</button>
            <button className="border-2 border-solid p-2">reset</button>
            <button className="border-2 border-solid p-2" onClick={OnStop}>stop</button>
           </div>
        </div>
    )
}
export default Stopwatch