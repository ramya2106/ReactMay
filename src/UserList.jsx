import useFetch from './useFetch';
import useLocalStorage from './useLocalStorage';
import useWindowWidth from './useWindowWidth';
function UserList(){
    const [name, setName] = useLocalStorage("userName","")
    const {data: users,loading,error} = useFetch("https://jsonplaceholder.typicode.com/users")
    
    const width = useWindowWidth();
    console.log(width)
    if(loading) return <h2>Loading....</h2>
    if(error) return <h2>{error}</h2>
    return(
        <>
        <input type="text" value={name} onChange={e => setName(e.target.value)}/>
        <h2>Window Width: {width}px</h2>
            <h1>User List</h1>
            {users.map(user => (
                <div>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </>
    )
}

export default UserList;