import React from 'react';
import { Heart, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 text-amber-600 font-semibold tracking-wider uppercase text-sm mb-4">
              <Heart className="h-4 w-4" /> <span>Our Story</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">
              Arrive as Guests, <br/>Leave as Family.
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed">
              Nestled in the peaceful enclaves of Upper Chandmari, Karma Casa is a highly-rated boutique homestay designed for those seeking a serene escape. We offer a quiet retreat from the bustling city center while keeping you perfectly positioned for adventures towards Nathula Pass and the historic Silk Route.
            </p>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Hosted by Karma and lovingly maintained by our caretaker, Manju, our philosophy is simple: we treat every guest like our own family. Enjoy the cozy, homely atmosphere where every detail is tailored for your comfort.
            </p>
            
            <div className="grid grid-cols-2 gap-6 border-t border-stone-100 pt-8">
              <div>
                <h4 className="text-4xl font-light text-amber-600 mb-2">5.0</h4>
                <div className="flex text-amber-500 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-stone-500">Exceptional guest ratings</p>
              </div>
              <div>
                <h4 className="text-4xl font-light text-amber-600 mb-2">24/7</h4>
                <p className="text-sm text-stone-500 mt-6">Personalized caretaker service</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="./images/bed.jpg" 
              alt="Cozy Room Interior" 
              className="rounded-lg shadow-2xl z-10 relative"
            />
            <div className="absolute -bottom-6 -left-6 bg-amber-50 p-6 rounded-lg shadow-xl z-20 max-w-xs border border-amber-100">
              <p className="italic text-stone-700 text-sm">
                "Karma and Manju made our stay unforgettable. The warmth and care we received felt exactly like home."
              </p>
              <p className="text-xs font-bold text-amber-700 mt-2">— Recent Guest</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
