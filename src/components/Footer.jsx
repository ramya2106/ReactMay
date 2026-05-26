import {useContext} from 'react';
import {ThemeContext} from '../context/ThemeContext';

function Footer(){
    const {theme} = useContext(ThemeContext);
    return(
        <main className="card">
            <h2>Footer Content</h2>
            <p>Theme from Context: {theme}</p>
        </main>
    )
}

export default Footer;