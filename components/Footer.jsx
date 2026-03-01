import React from 'react';
import { Sun, MapPin, Phone, Mail } from 'lucide-react';
import { scrollToSection } from '../utils/scrollTo';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4 text-white">
              <Sun className="h-6 w-6 mr-2 text-amber-500" />
              <span className="text-lg font-bold tracking-wider uppercase">Karma Casa</span>
            </div>
            <p className="text-sm mb-4 max-w-sm">
              A highly-rated boutique homestay in Gangtok offering warm hospitality, home-cooked meals, and a tranquil escape in the Himalayas.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-amber-500 transition-colors">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-amber-500 transition-colors">About Us</button></li>
              <li><button onClick={() => scrollToSection('amenities')} className="hover:text-amber-500 transition-colors">Amenities</button></li>
              <li><button onClick={() => scrollToSection('dining')} className="hover:text-amber-500 transition-colors">Dining</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> Upper Chandmari, Gangtok</li>
              <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> +91 98765 43210</li>
              <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> stay@karmacasa.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-12 pt-8 text-sm text-center flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Karma Casa Boutique Homestay. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built for direct bookings.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
