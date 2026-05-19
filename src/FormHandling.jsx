import React, {useState} from 'react';

function FormHandling(){
    const [formData,setFormData] = useState({
        name: "",
        email: '',
        password: ''
    });
    function handleChange(event){
        const {name,value} = event.target;
        setFormData((prev)=>({
            ...prev,
            [name]: value
        }))
    }
    function handleSubmit(event){
        event.preventDefault();
        alert("Form Submitted");
        setFormData({
            name: "",
        email: '',
        password: ''
        })
    }
    return(
        <>
            <h1>React Form Handling</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <br/>
                    <input type="text" name="name" value={formData.name} onChange={handleChange}/>
                </div>
                <br/>
                <div>
                    <label>Email:</label>
                    <br/>
                    <input type="email" name="email" value={formData.email} onChange={handleChange}/>
                </div>
                <br/>
                <div>
                    <label>Password:</label>
                    <br/>
                    <input type="password" name="password" value={formData.password} onChange={handleChange}/>
                </div>
                <br/>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default FormHandling