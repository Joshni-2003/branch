import React from "react"
import { CustomSpinner } from "./customspinner"
import CustomCard from "./customcard"
import Fetch from "./FetchProducts"
class Counter extends React.Component{
    state={
        count:0,
        data:""
    }
    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
    Decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    fetchproducts=()=>{
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(json=>{
            this.setState({data:json})
        })

    }
    render(){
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