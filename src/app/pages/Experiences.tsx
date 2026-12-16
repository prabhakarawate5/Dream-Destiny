import { Navbar } from "../components/Navbar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BookingModal } from "../components/BookingModal";
import { Star, Users, Clock } from "lucide-react";
import { useState } from "react";

const experiences = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1762049213151-9e1ffd491481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwbWFya2V0JTIwY3Vpc2luZXxlbnwxfHx8fDE3NjQ1OTA3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Street Food Tour",
    location: "Old Delhi, India",
    price: "₹1,500",
    rating: 4.9,
    reviews: 2341,
    duration: "3 hours",
    groupSize: "Up to 12",
    category: "Food & Drink",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1580128789542-d484253e94a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3ViYSUyMGRpdmluZyUyMG9jZWFufGVufDF8fHx8MTc2NDUwNzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Scuba Diving Adventure",
    location: "Andaman Islands, India",
    price: "₹4,500",
    rating: 5.0,
    reviews: 876,
    duration: "Full day",
    groupSize: "Up to 8",
    category: "Water Sports",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1556217603-efec4f7fd871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2lpbmclMjBzbm93JTIwbW91bnRhaW58ZW58MXx8fHwxNzY0NTkwNzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Ski Lessons & Mountain Tour",
    location: "Gulmarg, Kashmir",
    price: "₹6,000",
    rating: 4.8,
    reviews: 1234,
    duration: "6 hours",
    groupSize: "Up to 10",
    category: "Adventure",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1749528090473-cedfdcb338b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGZlc3RpdmFsJTIwdGVtcGxlfGVufDF8fHx8MTc2NDU5MDcxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Temple Ceremony Experience",
    location: "Varanasi, India",
    price: "₹2,000",
    rating: 4.9,
    reviews: 1567,
    duration: "4 hours",
    groupSize: "Up to 15",
    category: "Cultural",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1728477502090-262d3c07f33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGxhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NjQ1OTA3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Sunrise Photography Tour",
    location: "Taj Mahal, Agra",
    price: "₹3,000",
    rating: 5.0,
    reviews: 432,
    duration: "5 hours",
    groupSize: "Up to 6",
    category: "Photography",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1761470575018-135c213340eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMHJlc29ydHxlbnwxfHx8fDE3NjQ1OTA3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Ayurvedic Spa Day",
    location: "Kerala, India",
    price: "₹3,500",
    rating: 4.8,
    reviews: 2109,
    duration: "8 hours",
    groupSize: "Private",
    category: "Wellness",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjQ1NTMxODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Wildlife Safari",
    location: "Ranthambore, India",
    price: "₹7,500",
    rating: 5.0,
    reviews: 987,
    duration: "Full day",
    groupSize: "Up to 8",
    category: "Wildlife",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1632163358591-5ba3c9f4317d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG5hdHVyZXxlbnwxfHx8fDE3NjQ1NTY2Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Overnight Camping Under Stars",
    location: "Jaisalmer, Rajasthan",
    price: "₹5,000",
    rating: 4.9,
    reviews: 654,
    duration: "2 days",
    groupSize: "Up to 12",
    category: "Adventure",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1603741614953-4187ed84cc50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjQ0NjkwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Guided Mountain Trekking",
    location: "Manali, Himachal",
    price: "₹6,500",
    rating: 4.9,
    reviews: 1456,
    duration: "2 days",
    groupSize: "Up to 10",
    category: "Adventure",
  },
];

export default function Experiences() {
  const [selectedExperience, setSelectedExperience] = useState<typeof experiences[0] | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookNow = (experience: typeof experiences[0]) => {
    setSelectedExperience(experience);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-white">Unique Experiences</h1>
          <p className="text-xl text-white/90">
            Create unforgettable memories with our curated local experiences
          </p>
        </div>
      </div>

      {/* Experiences Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                  {experience.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-gray-900">{experience.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{experience.location}</p>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{experience.groupSize}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{experience.rating}</span>
                      <span className="text-gray-500 text-sm">({experience.reviews})</span>
                    </div>
                    <p className="text-purple-600">From {experience.price}</p>
                  </div>
                  <button 
                    onClick={() => handleBookNow(experience)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Modal */}
      {selectedExperience && (
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => {
            setIsBookingOpen(false);
            setSelectedExperience(null);
          }}
          experience={selectedExperience}
        />
      )}
    </div>
  );
}