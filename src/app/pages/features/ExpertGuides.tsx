import { Navbar } from "../../components/Navbar";
import { DestinationCard } from "../../components/DestinationCard";
import { destinations } from "../../data/destinations";
import { Award, BookOpen, Globe, Shield, Star, UserCheck } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const guides = [
  {
    name: "Rajesh Kumar",
    specialty: "Himalayan Trekking",
    experience: "12 years",
    languages: ["Hindi", "English", "Nepali"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
    rating: 4.9,
    trips: 150,
  },
  {
    name: "Priya Sharma",
    specialty: "Cultural & Heritage",
    experience: "8 years",
    languages: ["Hindi", "English", "French"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    rating: 5.0,
    trips: 120,
  },
  {
    name: "Arjun Menon",
    specialty: "Beach & Water Sports",
    experience: "10 years",
    languages: ["Hindi", "English", "Malayalam"],
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
    rating: 4.8,
    trips: 180,
  },
];

export default function ExpertGuides() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white">Expert Guides</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Travel with certified, experienced guides who bring destinations to life with local knowledge and passion
          </p>
        </div>
      </div>

      {/* Guide Qualifications */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">What Makes Our Guides Exceptional?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Award className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Certified Professionals</h4>
            <p className="text-gray-600 text-sm">
              All guides hold official certifications and undergo regular training in safety, first aid, and customer service
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Globe className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Local Expertise</h4>
            <p className="text-gray-600 text-sm">
              Deep knowledge of local culture, history, hidden gems, and authentic experiences you won't find in guidebooks
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Multilingual</h4>
            <p className="text-gray-600 text-sm">
              Fluent in multiple languages to ensure clear communication and comfortable interactions throughout your journey
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Safety First</h4>
            <p className="text-gray-600 text-sm">
              Wilderness first responder certified with extensive training in emergency protocols and risk management
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <UserCheck className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Background Verified</h4>
            <p className="text-gray-600 text-sm">
              All guides undergo thorough background checks and verification processes for your peace of mind
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Star className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="mb-3">Highly Rated</h4>
            <p className="text-gray-600 text-sm">
              Average guide rating of 4.8+ stars based on thousands of verified traveler reviews and feedback
            </p>
          </div>
        </div>
      </section>

      {/* Meet Our Guides */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">Meet Some of Our Expert Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guides.map((guide, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-64 bg-gray-200">
                  <ImageWithFallback
                    src={guide.image}
                    alt={guide.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2">{guide.name}</h3>
                  <p className="text-amber-600 mb-3">{guide.specialty}</p>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p>📅 {guide.experience} experience</p>
                    <p>🗣️ {guide.languages.join(", ")}</p>
                    <p>🎒 {guide.trips}+ successful trips</p>
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{guide.rating}</span>
                    <span className="text-gray-500 text-sm">Rating</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guide Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">What Our Guides Provide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">Cultural Insights</h4>
            <p className="text-gray-600">
              Deep dive into local traditions, customs, and stories that bring each destination to life
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">Safety & Support</h4>
            <p className="text-gray-600">
              Constant monitoring of group safety, weather conditions, and immediate assistance when needed
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">Photography Tips</h4>
            <p className="text-gray-600">
              Guidance on best photo spots, timing, and techniques to capture stunning memories
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">Local Recommendations</h4>
            <p className="text-gray-600">
              Insider tips on restaurants, shops, and hidden gems that tourists usually miss
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">Itinerary Flexibility</h4>
            <p className="text-gray-600">
              Adapt plans based on weather, group interests, and unexpected opportunities
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-600">
            <h4 className="mb-3">24/7 Communication</h4>
            <p className="text-gray-600">
              Always available to answer questions, provide assistance, or handle emergencies
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-r from-amber-50 to-amber-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">What Travelers Say About Our Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Rajesh made our Ladakh trek unforgettable! His knowledge of the terrain and local culture added so much depth to the experience. We felt safe and inspired every step of the way."
              </p>
              <p className="text-sm">— Anita & Suresh, Mumbai</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Priya's passion for Indian heritage was contagious! She shared stories and insights that made ancient monuments come alive. Best guide we've ever had!"
              </p>
              <p className="text-sm">— David & Lisa, Australia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Trips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-8">Trips Led by Expert Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.slice(0, 8).map((destination) => (
            <DestinationCard
              key={destination.id}
              image={destination.image}
              title={destination.title}
              location={destination.location}
              price={destination.price}
              rating={destination.rating}
              reviews={destination.reviews}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4 text-white">Experience the Difference of Expert Guidance</h2>
          <p className="text-xl mb-8 text-white/90">
            Every journey becomes extraordinary when led by passionate, knowledgeable guides
          </p>
          <button className="bg-white text-amber-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            Book a Guided Adventure
          </button>
        </div>
      </section>
    </div>
  );
}
