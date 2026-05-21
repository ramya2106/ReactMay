import {useState, useRef} from 'react';

function RefHandson(){
    const [student, setStudent] = useState('');
    const [email, setEmail] = useState('');
    const [result, setResult] = useState('');
    const [previous, setPrevious] = useState('')
    const previousName = useRef('')
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const submitCount = useRef(0);
    const focusName = () => {
        nameRef.current.focus();
    }
    const handleSubmit = () =>{
        setPrevious(previousName.current);
        console.log('enter')
        if(!student || !email){
            alert("Please fill all fields");
            return
        }
        submitCount.current +=1;
        setResult(`Name: ${student}
                   Email: ${email}
                   Submitted: ${submitCount.current} times`);
        previousName.current = student;
    }
    const clearForm = ()=>{
        setStudent('');
        setEmail('');
        setResult('');
        nameRef.current.focus();
    }
    return(
        <>
            <h1>Student Registration</h1>
            <input ref={nameRef} type="text" placeholder="Student Name" value={student} onChange={(e)=>setStudent(e.target.value)}/>
            <input ref={emailRef} type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <div>
                <button onClick={focusName}>Focus Name</button>
                <button onClick={handleSubmit}>Submit</button>
                <button onClick={clearForm}>Clear Form</button>
            </div>
            <h3>Previous Name: {previous}</h3>
            <p>Result: {result}</p>
        </>
    )
}

export default RefHandson;