import React, { useState, useEffect } from 'react';
import { Menu, X, Sun } from 'lucide-react';
import { scrollToSection } from '../utils/scrollTo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id, () => setIsMobileMenuOpen(false));
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <Sun className={`h-8 w-8 mr-2 ${isScrolled ? 'text-amber-600' : 'text-amber-400'}`} />
            <div>
              <h1 className={`text-xl font-bold tracking-wider uppercase ${isScrolled ? 'text-stone-900' : 'text-white'}`}>Karma Casa</h1>
              <p className={`text-xs tracking-widest ${isScrolled ? 'text-stone-500' : 'text-stone-200'}`}>A Boutique Homestay</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['About', 'Amenities', 'Dining', 'Location'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item.toLowerCase())}
                className={`text-sm font-medium hover:text-amber-500 transition-colors ${isScrolled ? 'text-stone-700' : 'text-stone-100'}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => handleNavClick('book')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors shadow-lg"
            >
              Book Direct
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={isScrolled ? 'text-stone-900' : 'text-white'}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2 text-center">
            {['About', 'Amenities', 'Dining', 'Location'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item.toLowerCase())}
                className="block w-full py-3 text-stone-700 font-medium hover:bg-amber-50"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => handleNavClick('book')}
              className="block w-full mt-4 bg-amber-600 text-white px-6 py-3 rounded-md font-semibold"
            >
              Book Direct & Save
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
