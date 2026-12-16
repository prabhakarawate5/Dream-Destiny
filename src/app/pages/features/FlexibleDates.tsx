import { Navbar } from "../../components/Navbar";
import { DestinationCard } from "../../components/DestinationCard";
import { destinations } from "../../data/destinations";
import { Calendar, CheckCircle, Clock, Zap } from "lucide-react";

export default function FlexibleDates() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white">Flexible Dates</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Choose your perfect timing with our flexible date options. Travel when it suits you best!
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">Why Flexible Dates?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="mb-3">No Rush Booking</h4>
            <p className="text-gray-600 text-sm">
              Book now and choose your dates later based on your schedule
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="mb-3">Multiple Departure Dates</h4>
            <p className="text-gray-600 text-sm">
              Choose from various departure dates throughout the year
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="mb-3">Easy Rescheduling</h4>
            <p className="text-gray-600 text-sm">
              Reschedule your trip up to 15 days before departure at no extra cost
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="mb-3">Season Options</h4>
            <p className="text-gray-600 text-sm">
              Travel in peak season, off-season, or shoulder season as per preference
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">How It Works</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="mb-2">Select Your Destination</h4>
                <p className="text-gray-600">
                  Browse our collection of trips and choose your perfect destination from the options below.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="mb-2">Book with Flexible Date Option</h4>
                <p className="text-gray-600">
                  During booking, select "Flexible Dates" and pay a small booking amount to secure your spot.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="mb-2">Choose Your Date</h4>
                <p className="text-gray-600">
                  Select from available dates up to 30 days before your preferred departure date.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="mb-2">Enjoy Your Trip</h4>
                <p className="text-gray-600">
                  Complete the payment and get ready for an amazing adventure at your chosen time!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Trips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-8">Trips with Flexible Dates</h2>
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
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4 text-white">Ready to Plan Your Flexible Trip?</h2>
          <p className="text-xl mb-8 text-white/90">
            Start exploring destinations and book with the freedom to choose your perfect dates
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            Browse All Trips
          </button>
        </div>
      </section>
    </div>
  );
}
