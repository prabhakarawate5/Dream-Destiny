import { Navbar } from "../components/Navbar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Star, Tag, Calendar, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { destinations } from "../data/destinations";
import { parsePrice, formatINR, formatDate } from "../data/pricing";

// Deals are a % off the REAL package price (see data/pricing.ts) – so a deal price
// can never contradict the price shown on the trip page.
// Owner: change pct / validUntil here. Expired deals hide automatically.
const dealConfig = [
  { id: 1, destinationId: 2, pct: 15, validUntil: "2027-03-31", included: ["4 nights hotel stay", "Daily breakfast", "Airport transfers", "Beach activities"] },
  { id: 2, destinationId: 8, pct: 10, validUntil: "2027-03-15", included: ["7 nights island stay", "Island hopping", "Scuba intro dive", "Guided tours"] },
  { id: 3, destinationId: 4, pct: 12, validUntil: "2027-02-28", included: ["5 nights heritage hotels", "City tours", "Cultural show", "Camel safari"] },
  { id: 4, destinationId: 3, pct: 10, validUntil: "2027-03-31", included: ["6 nights incl. houseboat", "All meals on board", "Ayurvedic massage", "Guided tours"] },
  { id: 5, destinationId: 5, pct: 8, validUntil: "2027-04-30", included: ["9 nights stay", "Inner-line permits", "Oxygen support", "All meals"] },
  { id: 6, destinationId: 1, pct: 15, validUntil: "2027-02-15", included: ["2 nights hotel", "Monument tickets", "Local transfers", "Daily breakfast"] },
];

const todayISO = new Date().toISOString().slice(0, 10);
const deals = dealConfig
  .filter((c) => c.validUntil >= todayISO)
  .map((c) => {
    const d = destinations.find((x) => x.id === c.destinationId)!;
    const base = parsePrice(d.price);
    return {
      id: c.id,
      destinationId: d.id,
      pct: c.pct,
      image: d.image,
      title: d.title,
      location: d.location,
      originalPrice: formatINR(base),
      discountPrice: formatINR(Math.round(base * (1 - c.pct / 100))),
      discount: `${c.pct}% OFF`,
      rating: d.rating,
      reviews: d.reviews,
      validUntil: formatDate(c.validUntil),
      included: c.included,
    };
  });

export default function Deals() {
  const navigate = useNavigate();
  const [claimingDeal, setClaimingDeal] = useState<number | null>(null);

  const handleClaimDeal = (deal: typeof deals[0]) => {
    setClaimingDeal(deal.id);
    
    // Simulate loading state for better UX
    setTimeout(() => {
      navigate("/claim-deal", { state: { deal } });
      setClaimingDeal(null);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-white">Exclusive Travel Deals</h1>
          <p className="text-xl text-white/90">
            Save big on your dream vacation with our limited-time offers
          </p>
        </div>
      </div>

      {/* Deals Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className="md:flex">
                <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                  <ImageWithFallback
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full shadow-lg">
                    <Tag className="w-4 h-4 inline mr-1" />
                    {deal.discount}
                  </div>
                </div>
                
                <div className="md:w-3/5 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="mb-1 text-gray-900">{deal.title}</h3>
                      <p className="text-gray-600 text-sm">{deal.location}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{deal.rating}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="mb-2">
                      <div className="text-xs text-gray-500 mb-1">Package Price</div>
                      <div className="flex items-center gap-3">
                        <span className="line-through text-gray-400 text-sm">{deal.originalPrice}</span>
                        <span className="text-orange-600 text-2xl font-bold">{deal.discountPrice}</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-0.5">per person • before GST • discount applied at booking</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                      <Calendar className="w-4 h-4" />
                      <span>Valid until {deal.validUntil}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm mb-2">Package Includes:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {deal.included.map((item, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => handleClaimDeal(deal)}
                    disabled={claimingDeal === deal.id}
                    className="relative w-full px-6 py-3.5 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg font-semibold hover:from-orange-700 hover:to-orange-800 active:scale-95 transition-all duration-200 shadow-md hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group z-10"
                    style={{ pointerEvents: 'auto' }}
                  >
                    {/* Button shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-700"></div>
                    
                    <span className="relative flex items-center justify-center gap-2">
                      {claimingDeal === deal.id ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Claim This Deal
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-orange-100 to-orange-200 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4">Don't Miss Out!</h2>
          <p className="text-gray-700 mb-8">
            Subscribe to our newsletter and get exclusive deals delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-orange-600"
            />
            <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}