import "./App.Css"
// import style from './App.module.css'
// import React from "react"

// function Function(){
//   return(
//     <>
//     <h1>welcome to react</h1>
//     <p>react is a js library which is used to build user interface</p>
//     </>
//   )
// }
// export default Function


// export function Base(){
//   return(
//     <>
//     <h5>This is recat class</h5>
//     <h2>hello good afternoon</h2>
//     </>
//   )
// }



// export function Parent(props){
//   return(
//     <h4>This is parent class {props.name}</h4>
//   )
// }



// export function Child(props){
//   return(
//     <h1>This is Children {props.children}</h1>
//   )
// }




// export function Fetch(){
 


//   return(
//     <div>
//     { fetch("https://fakestoreapi.com/products")
//   .then(response=>response.json())
//   .then(data=>console.log(data))}
//     </div>
    
//   )
// }







// let data=""
// await fetch("https://fakestoreapi.com/products")
// .then(res=>res.json())
// .then(json=>{
//   data=json
// })
// console.log(data)
// export function FetchProducts(){
//   return(
//   <>
//    <h1>{data[0].title}</h1>
//     <img src={data[0].img} />
//   </>
   
//   )
// }



// let dataaa =""
// await fetch("https://fakestoreapi.com/products")
// .then(res=>res.json())
// .then(json=>{
//   dataaa=json
// })
// console.log(dataaa)


// export function Products(){
//   return(
//     <>
//     {data.map(each=>(

    
//       <div>
//         <h1>{each.title}</h1>
//       </div>
//     ))}
//     </>
//   )
// }







// function Arrow(){
//   return(
//     <>
//     {fetch("https://fakestoreapi.com/products")
//     .then(res=>res.json())
//     .then(data=>console.log(data))}
//     </>
//   )
// }
// export default Arrow


// let data=""
// await fetch("https://fakestoreapi.com/products")
// .then(res=>res.json())
// .then(json=>{
//   data=json
// })
// // console.log(data)
// function Fake(){
//   return(
//     <div>
//       <h1>{data[1].title}</h1>
//       <img src={data[1].image} />
//       <p>{data[1].description}</p>
//     </div>
//   )
// }
// export default Fake





// let data=""
// await fetch("https://fakestoreapi.com/products/")
// .then(res=>res.json())
// .then(json=>{
//   data=json
// })
// // console.log(data)
// function Store(){
//   return(
//     <div id="container">
//     {data.map(each=>(
//       <div key={each.id}>
//         <h1 style={{color:"red"}}>{each.title}</h1>
//         <img src={each.image} />
//         <p className={style.title}>{each.description}</p>
//       </div>

//     ))}
//     </div>
//   )
// }
// export default Store




// import axios from "axios"

// let data=await axios.get("https://fakestoreapi.com/products")

// function Axios(){
//   return(
//     <>
//     {data.map(each=>(
//       <div>
//       <h1>{each.title}</h1>
//       <img src={each.image}/>
//       <p>{each.description}</p>
//       </div>
//     ))}
//     </>
//   )
// }
// export default Axios


import Card from 'react-bootstrap/Card';

export function BgColorExample(prop) {
  let {props:{title,description,image}}=prop
  return (
    <>
      {[
        
        'Success'
        
      ].map((variant) => (
        <Card
          bg={variant.toLowerCase()}
          key={variant}
          text={variant.toLowerCase() === 'light' ? 'dark' : 'white'}
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>Header</Card.Header>
          <Card.Body>
            <Card.Title>{variant} {title} </Card.Title>
            <Card.Text>
             {/* {description} */}
             <img src={image} />
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </>
  );
}





let data=""
await fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(json=>{
  data=json
})
// console.log(data)
// function Style({assets}){
function Style(){
  return(
    // console.log(props)
    
    
    <div id="container">
    {data.map(each=>
    <div id="contain" key={each.id} >
      <BgColorExample props={each}/>
    </div>

    )}
    </div>
  
  )}
export default Style






