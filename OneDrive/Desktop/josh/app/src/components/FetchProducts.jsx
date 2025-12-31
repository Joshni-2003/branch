

let data=""











await fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(json=>{
    data=json
})

console.log(data)
import CustomCard from "./customcard"
import { CustomSpinner } from "./customspinner"
import "./customstyles.css"









export function Rendering(){
    return(
        <div>
            {data==""?<CustomSpinner/>:<Fetch/>}
        </div>
    )
}

function Fetch(){
    return(
        <div className="cardcontainer">
        {data.map(each=>
            // <div className="card" key={each.id}>
                <CustomCard product={each}/>
                /* <h1>{each.title}</h1>
                <img src={each.image} />
                <p>{each.description}</p>
                <h4>{each.price}</h4> */
            // </div>
        )}
        </div>
       
    )
}
export default Fetch