import React from 'react';
import { Flame, Mountain, Wifi, Utensils, Coffee, Heart } from 'lucide-react';

const Amenities = () => {
  const amenitiesList = [
    { icon: <Flame />, title: "Winter Comforts", desc: "Stay cozy during chilly Himalayan nights with premium room heaters and luxurious bed warmers in every room." },
    { icon: <Mountain />, title: "Private Balconies", desc: "Wake up to breathtaking, unobstructed views of the Gangtok valley and surrounding mountain ranges." },
    { icon: <Wifi />, title: "High-Speed Wi-Fi", desc: "Stay connected with loved ones or get some remote work done with our reliable, high-speed internet access." },
    { icon: <Utensils />, title: "BBQ Facilities", desc: "Enjoy lively evenings under the stars. We offer dedicated BBQ facilities perfect for family and friends." },
    { icon: <Coffee />, title: "Kitchenette Access", desc: "Prefer to make your own midnight snack or early morning tea? Guests have access to a well-equipped kitchenette." },
    { icon: <Heart />, title: "Immaculate Rooms", desc: "Spacious, spotlessly clean rooms designed with a blend of modern aesthetics and traditional Himalayan warmth." },
  ];

  return (
    <section id="amenities" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Thoughtful Comforts</h2>
          <p className="text-stone-600">
            Our spacious rooms are meticulously equipped to ensure your stay in the Himalayas is warm, connected, and deeply relaxing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenitiesList.map((amenity, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-stone-100">
              <div className="h-12 w-12 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center mb-6">
                {amenity.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{amenity.title}</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                {amenity.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
