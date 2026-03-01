import React from 'react';
import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '../utils/scrollTo';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="./images/building.jpg" 
          alt="Gangtok Mountain View" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <span className="text-amber-400 font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">Welcome to Upper Chandmari, Gangtok</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif">
          Your Tranquil Himalayan Retreat.
        </h1>
        <p className="text-lg md:text-xl text-stone-100 mb-10 max-w-2xl mx-auto font-light">
          Experience the warmth of family, breathtaking valley views, and exceptional hospitality away from the city's hustle.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => scrollToSection('book')}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center shadow-lg"
          >
            Check Availability <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 px-8 py-4 rounded-full font-semibold transition-all"
          >
            Discover Karma Casa
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
