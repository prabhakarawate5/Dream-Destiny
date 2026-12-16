import { Navbar } from "../../components/Navbar";
import { DestinationCard } from "../../components/DestinationCard";
import { destinations } from "../../data/destinations";
import { Users, Heart, MessageCircle, Camera } from "lucide-react";

export default function SmallGroups() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white">Small Groups</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Experience intimate travel with small group sizes for meaningful connections and personalized attention
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">Why Small Groups?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="mb-3">Personal Attention</h4>
            <p className="text-gray-600 text-sm">
              Get individualized care and attention from guides with smaller group sizes
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="mb-3">Better Connections</h4>
            <p className="text-gray-600 text-sm">
              Form lasting friendships with fellow travelers in an intimate setting
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="mb-3">Unique Experiences</h4>
            <p className="text-gray-600 text-sm">
              Access exclusive locations and activities not suitable for large groups
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="mb-3">Flexible Itinerary</h4>
            <p className="text-gray-600 text-sm">
              Enjoy more flexibility to adjust plans based on group preferences
            </p>
          </div>
        </div>
      </section>

      {/* Group Size Info */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">Our Group Sizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl border-2 border-green-200">
              <h3 className="mb-4 text-green-800">Mini Groups</h3>
              <p className="text-4xl mb-4 text-green-600">2-6</p>
              <p className="text-gray-700 mb-4">Perfect for photography tours, adventure activities, and intimate experiences</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Maximum personalization</li>
                <li>✓ Private-like experience</li>
                <li>✓ Highly flexible schedule</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 p-8 rounded-xl border-2 border-green-300 transform scale-105">
              <h3 className="mb-4 text-green-900">Small Groups</h3>
              <p className="text-4xl mb-4 text-green-700">8-12</p>
              <p className="text-gray-800 mb-4">Ideal for most tours, trekking, and cultural experiences with great group dynamics</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Best group dynamics</li>
                <li>✓ Quality interactions</li>
                <li>✓ Balanced experience</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl border-2 border-green-200">
              <h3 className="mb-4 text-green-800">Medium Groups</h3>
              <p className="text-4xl mb-4 text-green-600">12-20</p>
              <p className="text-gray-700 mb-4">Great for city tours, festival trips, and social travel experiences</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Social atmosphere</li>
                <li>✓ Meet more travelers</li>
                <li>✓ Better value options</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">What Travelers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-700 mb-4 italic">
              "The small group size made the Ladakh trek so much better! We all became friends and the guide could cater to everyone's pace."
            </p>
            <p className="text-sm">— Neha Kapoor</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-700 mb-4 italic">
              "Loved the intimate atmosphere. We could ask questions, explore at our own pace, and really connect with local culture."
            </p>
            <p className="text-sm">— Aditya Malhotra</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-700 mb-4 italic">
              "Small group was perfect for photography. We got access to spots where large groups couldn't go. Amazing experience!"
            </p>
            <p className="text-sm">— Sanjana Reddy</p>
          </div>
        </div>
      </section>

      {/* Featured Trips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-8">Small Group Adventures</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.slice(4, 12).map((destination) => (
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
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4 text-white">Join Our Small Group Adventures</h2>
          <p className="text-xl mb-8 text-white/90">
            Experience the difference of traveling in intimate groups with like-minded explorers
          </p>
          <button className="bg-white text-green-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            Explore Small Group Trips
          </button>
        </div>
      </section>
    </div>
  );
}
