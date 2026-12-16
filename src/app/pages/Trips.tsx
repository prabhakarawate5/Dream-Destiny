import { Navbar } from "../components/Navbar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Star, Clock, Users, MapPin, Compass } from "lucide-react";
import { DestinationCard } from "../components/DestinationCard";
import { destinations } from "../data/destinations";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Trips() {
  const [filterType, setFilterType] = useState("All");
  const navigate = useNavigate();
  
  const filteredTrips = filterType === "All" 
    ? destinations 
    : destinations.filter(trip => trip.type === filterType);

  const handleCategoryClick = (type: string) => {
    if (type === "City") navigate("/category/city");
    else if (type === "Beach") navigate("/category/beach");
    else if (type === "Mountain") navigate("/category/mountain");
    else if (type === "Adventure") navigate("/category/adventure");
    else if (type === "Cruise") navigate("/category/cruise");
    else setFilterType(type);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section with Background Image */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1619467416348-6a782839e95f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmUlMjB3b3JsZCUyMG1hcHxlbnwxfHx8fDE3Njg2NjIyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Curated Trips"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/85 via-green-800/75 to-emerald-900/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mb-6">
            <Compass className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white animate-fade-in">Curated Trips</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-fade-in-delay">
            Handpicked journeys designed for unforgettable experiences
          </p>
          <div className="flex items-center justify-center gap-2 mt-6 text-white/80 animate-fade-in-delay-2">
            <MapPin className="w-5 h-5" />
            <span>{destinations.length} Amazing Destinations Across India</span>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {["All", "City", "Beach", "Mountain", "Adventure", "Cruise"].map((type) => (
            <button
              key={type}
              onClick={() => handleCategoryClick(type)}
              className={`px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 ${ 
                filterType === type
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Trips Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <h2 className="mb-2">{filterType === "All" ? "All Destinations" : `${filterType} Destinations`}</h2>
          <p className="text-gray-600">
            {filteredTrips.length} {filteredTrips.length === 1 ? 'destination' : 'destinations'} available
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTrips.map((trip, index) => (
            <div 
              key={trip.id} 
              onClick={() => navigate(`/destination/${trip.id}`)}
              style={{ animationDelay: `${index * 50}ms` }}
              className="animate-slide-up"
            >
              <DestinationCard
                id={trip.id}
                image={trip.image}
                title={trip.title}
                location={trip.location}
                price={trip.price}
                rating={trip.rating}
                reviews={trip.reviews}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}