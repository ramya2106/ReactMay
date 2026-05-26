import {useContext} from 'react';
import {ThemeContext} from './context/ThemeContext';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import './Theme.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import {Routes,Route,Link} from 'react-router-dom';
function App() {
  
  return (
    <>
      <h1>React Router Example</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </>
  )
}

export default App
