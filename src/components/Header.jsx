import {useContext} from 'react';
import {ThemeContext} from '../context/ThemeContext';

function Header(){
    const {theme, toggleTheme} = useContext(ThemeContext);
    return(
        <header className = "card">
            <h2>Header Component</h2>
            <p>Current Theme: {theme}</p>
            <button onClick={toggleTheme}>Switch Theme</button>
        </header>
    )
}

export default Header;