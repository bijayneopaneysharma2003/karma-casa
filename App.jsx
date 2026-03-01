import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import Dining from './components/Dining';
import Location from './components/Location';
import Booking from './components/Booking';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      <Navbar />
      <Hero />
      <About />
      <Amenities />
      <Dining />
      <Location />
      <Booking />
      <Footer />
    </div>
  );
};

export default App;
