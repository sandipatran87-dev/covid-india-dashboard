import { useState } from "react";   // ✅ missing import add
import Contact from './Contact.jsx';
import Home from './Home.jsx';
import NavScroll from './NavScroll.jsx';
import Service from './Service.jsx';
import API from './API.jsx';
import About from './About.jsx';        // ✅ missing import
import UserLogin from './UserLogin.jsx'; // ✅ missing import

// ❌ duplicate import काढला + Navigate add केला
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

function ProtectedRoute({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/" replace />;
}

export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>   
      <Router>
        <NavScroll />

        <Routes>

          {/* ❌ duplicate "/" route होता — Home काढला */}
          <Route path="/" element={<UserLogin setIsLoggedIn={setIsLoggedIn} />} />

         <Route path="/home" element={  <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Home />   </ProtectedRoute> } />   
         <Route path="/about" element={  <ProtectedRoute isLoggedIn={isLoggedIn}>
              <About />   </ProtectedRoute> } />
          <Route path="/contact" element={  <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Contact/>   </ProtectedRoute> } />
         <Route path="/ser" element={  <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Service />   </ProtectedRoute> } />
            <Route path="/api" element={  <ProtectedRoute isLoggedIn={isLoggedIn}>
              <API />   </ProtectedRoute> } />



        </Routes>
      </Router>
    </>
  );
}
