function Render(){
    let is_interview=true

    // let is_interview=false
    // if(is_interview){
    //     return(<h1>You selected in interview</h1>)
    // }else{
    //     return(<h1>relatives will scold you</h1>)
    // }
    return(
        <>
        {/* {is_interview?<h1>you selected</h1>:<h1>not selected</h1>} */}
        {is_interview&&"you are selected"}
        </>
    )

    
}
export default Render