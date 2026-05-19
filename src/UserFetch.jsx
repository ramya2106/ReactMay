import React, {useEffect,useState} from 'react';
import axios from 'axios';
function UserFetch(){
    // const [users,setUsers] = useState([]);
    // const [loading,setLoading] = useState(true);
    // const [error,setError] = useState('');

    const [state,setState] = useState({
        users: [],
        loading: true,
        error: ''
    })

    useEffect(()=>{
        // fetch("https://jsonplaceholder.typicode.com/users")
        // .then((response)=> response.json())
        // .then((data)=>{
        //     setUsers(data);
        //     setLoading(false)
        // })
        // .catch((err)=>{
        //     setError(err.message);
        //     setLoading(false);
        // })
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
           setState((prev)=>({
            ...prev,
            users:response.data,
            loading: false
           }))
        })
        .catch((err)=>{
            setState((prev)=>({
            ...prev,
            users:[],
            loading: false,
            err: err.message
           }))
        })
    },[])
    if(state.loading){
        return <h2>Loading...</h2>
    }
    if(state.error){
        return <h2>{state.error}</h2>
    }
    console.log(state);
    return(
        <div>
            <h1>User List using Fetch</h1>
            {
                state.users.map((user,index) => (
                    <div key={index}>
                        <h3>Name:{user.name}</h3>
                        <p>Email: {user.email}</p>
                        <p>City: {user.address.city}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default UserFetch
