import React from 'react'
import { DNA } from 'react-loader-spinner'

export class CustomSpinner extends React.Component {
  componentWillUnmount(){
    // alert("expired")
    console.log("expired")
  }
  render(){
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
    <DNA
visible={true}
height="80"
width="80"
ariaLabel="dna-loading"
wrapperStyle={{}}
wrapperClass="dna-wrapper"
/>
  </div>
  )
}}