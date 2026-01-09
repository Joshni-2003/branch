import { useEffect, useState } from "react"
import { CustomSpinner } from "../../../../src/components/customspinner"
import axios from 'axios'
import CustomCard from "../../../../src/components/customcard"

function Fetchproducts(){
    const[data,setData]=useState("")
    //side effects
    const getproducts=async()=>{
        try{
            let res=await axios.get("https://fakestoreapi.com/products")
            // console.log(res.data,"response")
            if(res.status==200){
                setData(res.data)
            }
        }catch(err){
            console.log(err)
        }

    }


    useEffect(()=>{
        getproducts()

    },[])

    return(
        <div>
            {/* {data.length>0?"display products":<CustomSpinner/>} */}
            {data.length>0?<div style={{display:"flex",flexWrap:"wrap"}}>{data.map((each)=><CustomCard product={each}/>)}</div>:<CustomSpinner/>}
        </div>
    )
}
export default Fetchproducts