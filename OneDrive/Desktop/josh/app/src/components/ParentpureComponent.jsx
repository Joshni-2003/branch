import React from "react";

class Parent extends React.PureComponent{
    constructor(){
        super()
        this.state={
            count:0
        }
    }
    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
    render(){
        console.log("parent rendering")
        return(
            <>
            <h1 className="text-3xl font-bold underline text-blue-400">{this.state.count}</h1>
            <button onClick={this.Increment}>increment</button>
            </>
        )
    }
}
export default Parent