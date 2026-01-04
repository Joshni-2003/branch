import { useEffect, useState } from "react"

function StopWatch(){
    const[count,setcount]=useState(0)
    const[start,setstart]=useState(false)

    const onstart=()=>{
        setstart(true)

    }
    const OnStop=()=>{
        setstart(false)

    }
    useEffect(()=>{
        let id
        if(start){
            id=setInterval(()=>{
                setcount((prev)=>prev+1)
            },1000)

        }
        return ()=>{
            clearInterval(id)
        }
    },[start])
    return(
        <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <div>
        <button className="border-2 border-solid p-2%" onClick={onstart}>start</button>
        <button className="border-2 border-solid p-2%">reset</button>
        <button className="border-2 border-solid p-2%" onClick={OnStop}>stop</button>
        </div>
        </div>
    )
}
export default StopWatch