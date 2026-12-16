import { Navbar } from "../../components/Navbar";
import { FeaturesSection } from "../../components/FeaturesSection";
import { DestinationCard } from "../../components/DestinationCard";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { destinations } from "../../data/destinations";
import { useNavigate } from "react-router";
import { Zap, MapPin, Calendar, Users } from "lucide-react";

export default function AdventurePage() {
  const navigate = useNavigate();
  const adventureDestinations = destinations.filter((dest) => dest.type === "Adventure");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section with Background Image */}
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1764604994070-c4aad164e122?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjByYWZ0aW5nJTIwbW91bnRhaW5zJTIwb3V0ZG9vcnxlbnwxfHx8fDE3Njg3NDE3OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Adventure Experiences"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 via-red-800/70 to-amber-900/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mb-6">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white animate-fade-in">Adventure Experiences</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8 animate-fade-in-delay">
            Get your adrenaline pumping with thrilling outdoor adventures
          </p>
          <div className="flex items-center justify-center gap-8 text-white/80 animate-fade-in-delay-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{adventureDestinations.length} Adventures</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Year-round</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Thrill Seekers</span>
            </div>
          </div>
        </div>
      </div>

      <FeaturesSection />

      {/* Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <h2 className="mb-2">Thrilling Adventure Destinations</h2>
          <p className="text-gray-600">
            {adventureDestinations.length} exciting adventures for adrenaline junkies
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adventureDestinations.map((destination) => (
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