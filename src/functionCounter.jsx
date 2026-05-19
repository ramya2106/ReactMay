import {useState} from 'react';
import ChildComp from './ChildComp';
function FunctionCounter(){
    const [count,setCount] = useState(0);
    const increment = () => {
        setCount(count+1)
    }
    return(
        <>
         <h1>Functional Counter</h1>
         <p>Count:{count}</p>
         <button onClick={increment}>Increment</button>
         <ChildComp count={count}/>
        </>
    )
}
export default FunctionCounter