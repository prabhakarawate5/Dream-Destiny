import { X, Calendar, Users, CreditCard, Smartphone, Building2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { saveDraft } from "../store/userStore";
import { parsePrice, parseMaxGuests, addDays } from "../data/pricing";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  experience: {
    id?: number;
    image?: string;
    title: string;
    location: string;
    price: string;
    duration: string;
    groupSize: string;
  };
}

export function BookingModal({ isOpen, onClose, experience }: BookingModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: "",
    guests: 1,
    name: "",
    email: "",
    phone: "",
    paymentMethod: "upi",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    // Hand over to the dedicated payment page
    const days = /day/i.test(experience.duration) ? Math.max(1, parseInt(experience.duration) || 1) : 1;
    saveDraft({
      kind: "experience",
      refId: experience.id ?? 0,
      title: experience.title,
      location: experience.location,
      image: experience.image || "",
      basePrice: parsePrice(experience.price),
      checkIn: bookingData.date,
      checkOut: addDays(bookingData.date, days > 1 ? days - 1 : 0),
      guests: Math.min(parseMaxGuests(experience.groupSize), bookingData.guests),
      traveller: { name: bookingData.name, email: bookingData.email, phone: bookingData.phone },
      useSeasons: false,
    });
    onClose();
    setStep(1);
    navigate("/checkout");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">{experience.title}</h3>
            <p className="text-sm text-gray-600">{experience.location}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            {["Details", "Information", "Payment"].map((label, index) => (
              <div key={label} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step > index + 1
                      ? "bg-green-600 text-white"
                      : step === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step > index + 1 ? "✓" : index + 1}
                </div>
                <span className="ml-2 text-sm">{label}</span>
                {index < 2 && <div className="w-16 h-0.5 bg-gray-200 mx-4" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Select Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, date: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Number of Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={bookingData.guests}
                    onChange={(e) =>
                      setBookingData({
                        ...bookingData,
                        guests: parseInt(e.target.value),
                      })
                    }
                    min="1"
                    max="20"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Group size: {experience.groupSize}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span>Duration:</span>
                  <span>{experience.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Price per person:</span>
                  <span className="text-blue-600">{experience.price}</span>
                </div>
                <div className="border-t border-blue-200 mt-2 pt-2 flex justify-between">
                  <span>Total:</span>
                  <span className="text-blue-600">
                    ₹{parseInt(experience.price.replace(/[₹,]/g, "")) * bookingData.guests}
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={bookingData.name}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {step === 2 ? "Continue to Payment" : "Continue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
