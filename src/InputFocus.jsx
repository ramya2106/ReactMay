import {useRef} from 'react';

function InputFocus(){
    const inputRef = useRef(null);
    const countRef = useRef(0);
    const handleFocus = () => {
        inputRef.current.focus();
    }
    const increment = () =>{
        countRef.current +=1;
       console.log(countRef.current)
    }
    return(
        <>
            <input type="text" placeholder="Type Here..." ref={inputRef}/>
            <button onClick={handleFocus}>Focus Input</button>
            
            <button onClick={increment}>Increment Ref</button>
        </>
    )
}

export default InputFocus