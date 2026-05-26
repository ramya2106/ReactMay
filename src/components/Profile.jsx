import {useContext} from 'react';
import {UserContext} from '../context/UserContext';

function Profile(){
    const {user, setUser} = useContext(UserContext);

    return(
        <>
            <h3>Welcome {user}</h3>
            <button onClick={()=>setUser("Sankar")}>
                Change User
            </button>
        </>
    )
}

export default Profile;