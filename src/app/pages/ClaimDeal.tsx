import { Navbar } from "../components/Navbar";
import { useLocation, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Tag, CheckCircle, Calendar, User, Mail, Phone, CreditCard } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { sendDealClaimEmail } from "../services/emailService";

export default function ClaimDeal() {
  const location = useLocation();
  const navigate = useNavigate();
  const deal = location.state?.deal;
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    guests: 1,
  });

  const [claimed, setClaimed] = useState(false);
  const [dealCode, setDealCode] = useState("");

  // Redirect if no deal is present
  useEffect(() => {
    if (!deal) {
      navigate("/deals");
    }
  }, [deal, navigate]);

  if (!deal) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(2);
    } else {
      const generatedCode = `DEAL${Date.now().toString().slice(-6)}`;
      setDealCode(generatedCode);

      // Save claimed deal to localStorage
      const claimedDeals = JSON.parse(localStorage.getItem("claimedDeals") || "[]");
      const newClaim = {
        id: Date.now(),
        dealId: deal.id,
        dealTitle: deal.title,
        discount: deal.discount,
        discountPrice: deal.discountPrice,
        dealCode: generatedCode,
        ...formData,
        claimedDate: new Date().toISOString(),
      };
      claimedDeals.push(newClaim);
      localStorage.setItem("claimedDeals", JSON.stringify(claimedDeals));
      
      // Send email notification
      await sendDealClaimEmail({
        name: formData.name,
        email: formData.email,
        dealTitle: deal.title,
        discount: deal.discount,
        discountPrice: deal.discountPrice,
        dealCode: generatedCode,
      });
      
      setClaimed(true);
      
    }
  };

  if (claimed) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="mb-4 text-green-600">Deal Claimed Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Your {deal.discount} discount code is ready. Use “Book this trip” below and it is applied automatically to the price.
            </p>
            <div className="bg-green-50 p-6 rounded-lg mb-6">
              <p className="text-sm text-gray-600 mb-2">Deal Code:</p>
              <p className="text-2xl text-green-600 mb-4">{dealCode}</p>
              <p className="text-sm text-gray-600">
                A confirmation email has been sent to <strong>{formData.email}</strong>
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-700">
                📧 Check your email for complete deal details and booking instructions.
              </p>
            </div>
            <button
              onClick={() => navigate(`/destination/${deal.destinationId}?deal=${deal.pct}&code=${dealCode}`)}
              className="w-full py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors mb-3"
            >
              Book this trip with {deal.discount}
            </button>
            <button onClick={() => navigate("/deals")} className="text-gray-500 text-sm hover:underline">Back to deals</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Deal Info */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="relative h-64">
              <ImageWithFallback
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full shadow-lg">
                <Tag className="w-4 h-4 inline mr-1" />
                {deal.discount}
              </div>
            </div>
            <div className="p-6">
              <h2 className="mb-2">{deal.title}</h2>
              <p className="text-gray-600 mb-4">{deal.location}</p>
              
              <div className="bg-orange-50 p-4 rounded-lg mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Original Price:</span>
                  <span className="line-through text-gray-400">{deal.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Discounted Price:</span>
                  <span className="text-orange-600">{deal.discountPrice}</span>
                </div>
                <div className="border-t border-orange-200 pt-2 mt-2 flex items-center justify-between">
                  <span>You Save:</span>
                  <span className="text-green-600">
                    ₹{parseInt(deal.originalPrice.replace(/[₹,]/g, "")) - parseInt(deal.discountPrice.replace(/[₹,]/g, ""))}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm mb-2">Package Includes:</p>
                <ul className="space-y-1">
                  {deal.included.map((item: string, index: number) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Valid until {deal.validUntil}</span>
              </div>
            </div>
          </div>

          {/* Right - Claim Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="mb-6">Claim Your Deal</h3>
            
            {/* Progress Indicator */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= 1 ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <span className="ml-3 text-sm">Your Details</span>
              </div>
              <div className="w-16 h-0.5 bg-gray-200 mx-4" />
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= 2 ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <span className="ml-3 text-sm">Confirm</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-600"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-600"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-600"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Preferred Travel Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        value={formData.travelDate}
                        onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-600"
                        min={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Number of Guests</label>
                    <input
                      type="number"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-600"
                      min="1"
                      max="20"
                      required
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="mb-4">Confirm Your Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span>{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span>{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span>{formData.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Travel Date:</span>
                        <span>{formData.travelDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Guests:</span>
                        <span>{formData.guests}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="text-sm text-orange-800">
                      ✨ By claiming this deal, you're locking in the {deal.discount} discount. 
                      A confirmation email will be sent to your registered email address.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <input type="checkbox" id="terms" className="mt-1" required />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      I agree to receive booking confirmation and travel details via email and SMS
                    </label>
                  </div>
                </div>
              )}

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
                  className="flex-1 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                >
                  {step === 1 ? (
                    <>Continue</>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Claim Deal
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}