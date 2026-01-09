import React from "react"
class Child extends React.Component{
    render(){
        console.log("child rendering")
        return(
            <h1>This is child class</h1>
        )
    }
}
export default Child