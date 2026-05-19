import {useRef} from 'react';

function FormHandlingRef(){
    const nameRef = useRef();
    const emailRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name:",nameRef.current.value);
        console.log("Name:",emailRef.current.value);
    }
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Name" ref={nameRef}/>
            <br/><br/>
            <input type="email" placeholder="Enter Email" ref={emailRef}/>
            <br/><br/>
            <button type="submit">Submit</button>
        </form>
    )
}

export default FormHandlingRef;