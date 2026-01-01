import React from "react"
import { CustomSpinner } from "./customspinner"
import CustomCard from "./customcard"
import axios from "axios"
import Fetch from "./FetchProducts"
class Counter extends React.Component{
   constructor(){
    console.log("constructor")
    super()
    this.state={
        count:0,
        data:[]
    }
   }
   getDerviedStateFromProps(){
    console.log("get derived state from props")

   }
   shouldComponentUpdate(){
    // return false
    return true
   }
   getSnapshotBeforeUpdate(prevstate,prevprops){
    console.log(prevstate,prevprops)
   }
   componentDidMount(){
    // console.log("component did mount")
    this.fetchproducts()
   }

    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
    Decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    fetchproducts=async()=>{
        try{
            let res=await axios.get('https://fakestoreapi.com/products')
        // res=await res.json()
        console.log(res.data,"dataa")
       this.setState({data:res.data})
    
        }catch(err){
            console.log(err,"error")
        }

    }
    render(){
        console.log("render")
        return(
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
            <p>{this.state.count}</p>
            <button onClick={this.Increment}>increment</button>
            <button onClick={this.Decrement}>decrement</button>
            <button onClick={this.fetchproducts}>fetchproducts</button>
            {this.state.data.length>0?<>
            <Fetch/>
            {this.state.data.map(each=>
                <CustomCard product={each}/>
            )}
            </>:<CustomSpinner/>}
            </div>

        )
    }
}
export default Counter