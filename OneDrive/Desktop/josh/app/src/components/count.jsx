import React from "react"
class Count extends React.Component{
    state={
        count:0
    }
    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
    Decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    render(){
        return(
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
            <h1>{this.state.count}</h1>
            <button onClick={this.Increment}>increment</button>
            <button onClick={this.Decrement}>decrement</button>
            </div>
        )
    }
}
export default Count