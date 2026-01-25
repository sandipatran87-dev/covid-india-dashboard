
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavScroll from './NavScroll';
import Home from './Home';

import About from './About';

import Service from './Service';
import Contact from './Contact';
import Api from './Api';
export default function App(){
  return (
    <Router>
      <NavScroll /> {/* Always render Navbar component */}
      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/ser" element={<Service />} />
       <Route path="/contact" element={<Contact />} />
        <Route path="/api" element={<Api/>} />
      </Routes>
    </Router>
  );}