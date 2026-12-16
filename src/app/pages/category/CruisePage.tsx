import { Navbar } from "../../components/Navbar";
import { FeaturesSection } from "../../components/FeaturesSection";
import { DestinationCard } from "../../components/DestinationCard";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { destinations } from "../../data/destinations";
import { useNavigate } from "react-router";
import { Ship, MapPin, Calendar, Users } from "lucide-react";

export default function CruisePage() {
  const navigate = useNavigate();
  const cruiseDestinations = destinations.filter((dest) => dest.type === "Cruise");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section with Background Image */}
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1554291316-14f5bf066cac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnVpc2UlMjBzaGlwJTIwb2NlYW4lMjBsdXh0cnl8ZW58MXx8fHwxNzY4NzQxNzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Cruise Experiences"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 via-teal-800/70 to-green-900/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mb-6">
            <Ship className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white animate-fade-in">Cruise Experiences</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8 animate-fade-in-delay">
            Sail through serene waters and discover floating paradises
          </p>
          <div className="flex items-center justify-center gap-8 text-white/80 animate-fade-in-delay-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{cruiseDestinations.length} Cruises</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Best: Oct-Feb</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Luxury Travel</span>
            </div>
          </div>
        </div>
      </div>

      <FeaturesSection />

      {/* Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <h2 className="mb-2">Luxury Cruise Destinations</h2>
          <p className="text-gray-600">
            {cruiseDestinations.length} unforgettable water-based journeys
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cruiseDestinations.map((destination) => (
            <div key={destination.id} onClick={() => navigate(`/destination/${destination.id}`)}>
              <DestinationCard
                id={destination.id}
                image={destination.image}
                title={destination.title}
                location={destination.location}
                price={destination.price}
                rating={destination.rating}
                reviews={destination.reviews}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}