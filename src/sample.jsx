// function Sample(){
//     return(
//         <h1>Hello World!</h1>
//     )
// }
import React from 'react'
import './App.css'
const Sample = ()=>{
    const name = "Ramya";
    const isloggedIn = true;
    let message = '';
    if(isloggedIn){
      message =  `Welcome to my react application ${name}`
    } else {
      message =  `Please Login!`
    }
    return(
        <div>
             <h1>Hello World!</h1>
             <p>{message}</p>
        </div>
    )
}
export default Sample;