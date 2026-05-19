import {useState, useCallback, useMemo} from 'react';
import Childmemo from './Childmemo';
const Parentmemo = () =>{
    const [text,setText] = useState('');
    const [count,setCount] = useState(0);
    const [message,setMessage] = useState('');
    const handleClick = () =>{
        setCount(count+1)
    }
    const getData = useCallback((data) => {
        setMessage(data)
    },[count])
    const expensiveCal = useMemo(() => {
        console.log("Calciulating");
        return count*2;
    },[count])
    console.log("Parent is rendering")
    return(
        <>
            <h2>{message}</h2>
            <h3>Result: {expensiveCal}</h3>
            <input type="text" onChange={(e)=>setText(e.target.value)}/>
            <p>{text}</p>
            <button onClick={handleClick}>Click</button>
            <Childmemo count={count} getData={getData}/>
        </>
    )
}

export default Parentmemo