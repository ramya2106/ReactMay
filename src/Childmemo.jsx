import React from 'react'

function Childmemo(props){
    console.log("Child is rendering")
    return(
        <>
        <button onClick={()=> props.getData("Hello from Child")}>Get Data</button>
        <h2>Count: {props.count}</h2>
        </>
    )
}

export default React.memo(Childmemo)