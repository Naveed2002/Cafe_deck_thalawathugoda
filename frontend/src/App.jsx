import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import Detail from './components/Detail';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';


function App() {
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        {/* Navigation */}
        <Navbar onReservationClick={() => setIsReservationModalOpen(true)} />
        
        <Routes>
          <Route path="/" element={
            <>
              {/* Hero Section */}
              <Hero />

              {/* Detail Section */}
              <Detail/>
              
              {/* Gallery Section */}
              <Gallery/>

              {/* Menu Section */}
              <Menu/>
             
              {/* Footer */}
              <Footer />
            </>
          } />
          
          {/* Admin Routes */}
          
       
        </Routes>
        
        {/* Reservation Modal */}
        <ReservationModal 
          isOpen={isReservationModalOpen} 
          onClose={() => setIsReservationModalOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;