import {useContext} from 'react';
import {ThemeContext} from '../context/ThemeContext';

function MainContext(){
    const {theme} = useContext(ThemeContext);
    return(
        <main className="card">
            <h2>Main Content</h2>
            <p>Theme from Context: {theme}</p>
        </main>
    )
}

export default MainContext;