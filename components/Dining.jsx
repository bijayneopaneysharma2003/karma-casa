import React from 'react';
import { Coffee } from 'lucide-react';

const Dining = () => {
  return (
    <section id="dining" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            <img 
              src="./images/brakefast.jpg" 
              alt="Delicious Breakfast" 
              className="rounded-lg w-full h-64 object-cover shadow-md"
            />
            <img 
              src="./images/food.jpg" 
              alt="Home Cooked Dinner" 
              className="rounded-lg w-full h-64 object-cover shadow-md mt-8"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">
              A Taste of Home in the Himalayas
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed">
              Food at Karma Casa is an experience in itself. We are renowned for our delicious, home-cooked meals prepared fresh right at the property. Whether you crave authentic local flavors or comforting familiar dishes, our kitchen caters to both vegetarian and non-vegetarian preferences.
            </p>
            <div className="bg-stone-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h4 className="font-bold text-stone-900 mb-2 flex items-center">
                <Coffee className="h-5 w-5 text-amber-600 mr-2" /> 
                Our Famous Breakfast
              </h4>
              <p className="text-sm text-stone-600">
                Our morning spread receives special appreciation from almost all our guests. Wake up to the aroma of freshly brewed tea, hot parathas, and local delicacies served piping hot as you gaze at the misty valley.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dining;
