import React from 'react';
import { MapPin } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-24 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Perfectly Positioned for Peace & Adventure
            </h2>
            <p className="text-stone-300 mb-6 leading-relaxed">
              Karma Casa is located in Upper Chandmari, a serene residential area roughly 4 to 6 kilometers from the bustling MG Marg. This distance is our greatest asset—offering you a quiet, relaxing environment away from traffic and noise.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <MapPin className="h-6 w-6 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Ideal Starting Point</strong>
                  <span className="text-stone-400 text-sm">Perfectly located for early morning departures towards Nathula Pass, Tsomgo Lake, and the Silk Route.</span>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="h-6 w-6 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Easy City Access</strong>
                  <span className="text-stone-400 text-sm">While we are away from the center, local taxis are easily available. We are happy to arrange reliable cabs for your trips to MG Marg's shopping and dining areas.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Embed */}
          <div className="bg-stone-800 p-2 rounded-xl">
            <div className="w-full h-80 rounded-lg overflow-hidden relative">
              <iframe
                title="Karma Casa Location on Google Maps"
                src="https://maps.google.com/maps?q=Karma%20Casa,%20Upper%20Chandmari,%20Gangtok&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;