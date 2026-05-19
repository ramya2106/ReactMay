import {useState, useEffect} from 'react';

function FunTimer(){
    const [count, setCount] = useState(0);
    const [color,setColor] = useState("lightblue");
    // componentDidMount, ComponentDidUpdate, componentwillunmout
    // useEffect(()=>{
    //     console.log("Component Mounted");
    //     const timer = setInterval(()=>{
    //         console.log("Timer Running");
    //         setCount((prevCount)=>prevCount+1);
    //     },1000)
    //     return()=>{
    //         console.log("Component Unmounted");
    //         // clearInterval(timer)
    //     }
    // },[])
    useEffect(()=>{
        console.log("Color Updated");
        document.body.style.backgroundColor = color
    },[color])
    return(
        <>
            <h1>Timer: {count}</h1>
            <h2>Background color: {color}</h2>
            <button onClick={()=>setColor("pink")}>Change Color</button>
        </>
    )
}

export default FunTimer