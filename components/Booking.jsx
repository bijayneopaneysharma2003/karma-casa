import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Booking = () => {
  return (
    <section id="book" className="py-24 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          <div className="bg-amber-700 text-white p-10 lg:w-2/5 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-serif font-bold mb-2">Book Direct & Save</h3>
              <p className="text-amber-100 mb-8">
                Skip the third-party fees. Book directly with us for the best rates, personalized room selection, and direct communication with Karma.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-amber-300 mr-4" />
                  <div>
                    <p className="text-sm text-amber-200">Call/WhatsApp us</p>
                    <p className="font-semibold">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-amber-300 mr-4" />
                  <div>
                    <p className="text-sm text-amber-200">Email us</p>
                    <p className="font-semibold">stay@karmacasa.in</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-amber-300 mr-4" />
                  <div>
                    <p className="text-sm text-amber-200">Location</p>
                    <p className="font-semibold">Upper Chandmari, Gangtok, Sikkim</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-amber-600/50">
              <p className="text-sm italic">"The best place we stayed in Sikkim. Don't think twice, just book it!"</p>
            </div>
          </div>

          <div className="p-10 lg:w-3/5">
            <h3 className="text-2xl font-bold text-stone-900 mb-6">Send an Inquiry</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Check-in Date</label>
                  <div className="relative">
                    <input type="date" className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Check-out Date</label>
                  <div className="relative">
                    <input type="date" className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Number of Guests</label>
                  <select className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors bg-white">
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4+ Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" placeholder="+91 XXXX XXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Special Requests or Questions</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-stone-300 rounded-md focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors" placeholder="Tell us about your trip..."></textarea>
              </div>
              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-md transition-colors shadow-md">
                Request to Book
              </button>
              <p className="text-xs text-center text-stone-500 mt-4">
                This is an inquiry. We will get back to you to confirm availability and payment details.
              </p>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Booking;
