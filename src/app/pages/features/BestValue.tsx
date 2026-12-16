import { Navbar } from "../../components/Navbar";
import { DestinationCard } from "../../components/DestinationCard";
import { destinations } from "../../data/destinations";
import { DollarSign, Gift, Shield, TrendingDown, CheckCircle, Sparkles } from "lucide-react";

const valuePackages = [
  {
    title: "All-Inclusive Packages",
    description: "No hidden costs - accommodation, meals, transport, and activities all included",
    icon: Gift,
  },
  {
    title: "Best Price Guarantee",
    description: "Find a lower price elsewhere? We'll match it plus give you 5% off",
    icon: TrendingDown,
  },
  {
    title: "Group Discounts",
    description: "Save up to 20% when booking for 4 or more travelers",
    icon: Sparkles,
  },
  {
    title: "Quality Assurance",
    description: "Handpicked hotels, verified guides, and premium experiences at great prices",
    icon: Shield,
  },
];

export default function BestValue() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
            <DollarSign className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-6 text-white">Best Value</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Premium travel experiences at unbeatable prices - we ensure quality without compromise
          </p>
        </div>
      </div>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">Why We Offer The Best Value</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {valuePackages.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">What's Included in Our Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Accommodation</h4>
              <p className="text-gray-600 text-sm">
                Handpicked hotels and guesthouses offering comfort, cleanliness, and great locations
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Transportation</h4>
              <p className="text-gray-600 text-sm">
                All internal transfers, airport pickups, and comfortable travel between destinations
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Meals</h4>
              <p className="text-gray-600 text-sm">
                Daily breakfast and select lunches/dinners featuring local and international cuisine
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Activities</h4>
              <p className="text-gray-600 text-sm">
                Guided tours, entrance fees, and unique experiences as mentioned in itinerary
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Expert Guides</h4>
              <p className="text-gray-600 text-sm">
                Professional, certified guides with deep local knowledge throughout your journey
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h4 className="mb-3">Support</h4>
              <p className="text-gray-600 text-sm">
                24/7 customer support before, during, and after your trip for complete peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Comparison */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-12 text-center">How We Keep Prices Low</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h4 className="mb-3">Direct Partnerships</h4>
            <p className="text-gray-600 text-sm">
              We work directly with local hotels and service providers, cutting out middlemen
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h4 className="mb-3">Bulk Booking</h4>
            <p className="text-gray-600 text-sm">
              High volume bookings allow us to negotiate better rates and pass savings to you
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h4 className="mb-3">Efficient Operations</h4>
            <p className="text-gray-600 text-sm">
              Streamlined processes and digital booking reduce overhead costs significantly
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h4 className="mb-3">No Hidden Fees</h4>
            <p className="text-gray-600 text-sm">
              Transparent pricing with all costs upfront - what you see is what you pay
            </p>
          </div>
        </div>
      </section>

      {/* Money Saving Tips */}
      <section className="bg-gradient-to-r from-purple-50 to-purple-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center">Money-Saving Travel Tips</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                1
              </div>
              <div>
                <h4 className="mb-2">Book Early</h4>
                <p className="text-gray-600 text-sm">
                  Early bird discounts up to 15% off when booking 60+ days in advance
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                2
              </div>
              <div>
                <h4 className="mb-2">Travel Off-Season</h4>
                <p className="text-gray-600 text-sm">
                  Save 20-30% by traveling during shoulder season with fewer crowds and better weather
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                3
              </div>
              <div>
                <h4 className="mb-2">Join Group Departures</h4>
                <p className="text-gray-600 text-sm">
                  Group bookings get special rates - form a group of 4+ and save significantly
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                4
              </div>
              <div>
                <h4 className="mb-2">Subscribe to Deals</h4>
                <p className="text-gray-600 text-sm">
                  Get exclusive access to flash sales and member-only discounts via email
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Value Trips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="mb-8">Our Best Value Packages</h2>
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
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4 text-white">Get Premium Quality at Budget Prices</h2>
          <p className="text-xl mb-8 text-white/90">
            Discover amazing destinations without breaking the bank
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            View All Value Deals
          </button>
        </div>
      </section>
    </div>
  );
}
