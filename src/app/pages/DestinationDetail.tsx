import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams, useLocation } from 'react-router';
import { SaveButton } from '../components/SaveButton';
import { PriceSummary } from '../components/PriceSummary';
import { addDays, calculatePrice, parseDays, parseMaxGuests, parsePrice, formatINR, formatDate } from '../data/pricing';
import { getCurrentUser, saveDraft, useAuthReady } from '../store/userStore';
import { Navbar } from '../components/Navbar';
import { DestinationGallery } from '../components/DestinationGallery';
import { SlotPicker } from '../components/SlotPicker';
import { Departure, seatsLeft, listDepartures } from '../store/dataService';
import { hasDestinationImages } from '../data/destinationImages';
import {
  MapPin,
  Star,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  ArrowLeft,
  Calendar,
} from 'lucide-react';
import { destinations } from '../data/destinations';
import { getDestinationDetails } from '../services/bookingService';

export default function DestinationDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const destinationId = id ? parseInt(id) : null;
  const [searchParams] = useSearchParams();
  const loc = useLocation();
  const dealPct = Math.min(60, Math.max(0, parseInt(searchParams.get('deal') || '0') || 0));
  const dealCode = searchParams.get('code') || undefined;

  const [destination, setDestination] = useState<any>(null);
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Booking state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [departure, setDeparture] = useState<Departure | null>(null);

  // Booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const sessionUser = getCurrentUser();
  const [bookingData, setBookingData] = useState({
    name: sessionUser?.name || '',
    email: sessionUser?.email || '',
    phone: sessionUser?.phone || '',
  });

  useEffect(() => {
    if (!destinationId) {
      navigate('/');
      return;
    }

    const loadDestination = async () => {
      try {
        setLoading(true);
        setError(''); // Clear any previous errors
        const dest = destinations.find((d) => d.id === destinationId);
        
        if (!dest) {
          setError('Destination not found');
          return;
        }

        setDestination(dest);
        const detailsData = await getDestinationDetails(destinationId);
        setDetails(detailsData);
      } catch (err) {
        console.error('Error fetching destination details:', err);
        // Error is now handled with fallback data in the service
        // Try to load destination again to get the mock data
        const dest = destinations.find((d) => d.id === destinationId);
        if (dest) {
          setDestination(dest);
          // Force re-fetch with fallback
          getDestinationDetails(destinationId).then(setDetails).catch(() => {});
        } else {
          setError('Failed to load destination details');
        }
      } finally {
        setLoading(false);
      }
    };

    loadDestination();
  }, [destinationId, navigate]);

  const handleSelectSlot = (dep: Departure | null) => {
    setDeparture(dep);
    if (dep) {
      setCheckIn(dep.startDate);
      setCheckOut(addDays(dep.startDate, parseDays(destination?.duration || '1') - 1));
      setGuests((g) => Math.min(g, Math.max(1, seatsLeft(dep))));
    } else {
      setCheckIn(''); setCheckOut('');
    }
  };

  const handleBookNow = () => {
    if (!departure) return;
    setShowBookingModal(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingStep < 2) {
      setBookingStep(bookingStep + 1);
      return;
    }
    if (!destination) return;
    saveDraft({
      kind: 'destination',
      refId: destination.id,
      title: destination.title,
      location: destination.location,
      image: destination.image,
      type: destination.type,
      basePrice: parsePrice(destination.price),
      departureId: departure?.id || null,
      checkIn,
      checkOut,
      guests,
      traveller: { name: bookingData.name, email: bookingData.email, phone: bookingData.phone },
      dealPct,
      dealCode,
    });
    navigate('/checkout');
  };

  // Prefill traveller details once the signed-in user is known
  const authReady = useAuthReady();
  useEffect(() => {
    const u = getCurrentUser();
    if (u) setBookingData((b) => ({ name: b.name || u.name, email: b.email || u.email, phone: b.phone || u.phone || '' }));
  }, [authReady]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
        </div>
      </div>
    );
  }

  if (error || !destination || !details) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-red-600 mb-4">{error || 'Destination not found'}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const days = parseDays(destination.duration);
  const maxGuests = Math.max(1, Math.min(parseMaxGuests(destination.groupSize), departure ? seatsLeft(departure) : 99));
  const pricing = calculatePrice({ basePrice: parsePrice(destination.price), type: destination.type, checkIn: checkIn || undefined, guests, dealPct });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg mb-6 cursor-pointer z-10 relative"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Photo Gallery - Using Local Images */}
          <div className="p-6">
            <DestinationGallery 
              destinationId={destination.id}
              destinationTitle={destination.title}
              editable={false}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4"><h1 className="mb-2">{destination.title}</h1><SaveButton id={destination.id} label className="border border-gray-200 flex-shrink-0" /></div>
                <div className="flex items-center gap-4 text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>{destination.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span>
                      {destination.rating} ({destination.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="mb-3">About This Experience</h3>
                <p className="text-gray-700 leading-relaxed">{details.description}</p>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="mb-3">Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {details.highlights.map((highlight: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's Included */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="mb-3">What's Included</h3>
                  <ul className="space-y-2">
                    {details.included.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3">Not Included</h3>
                  <ul className="space-y-2">
                    {details.notIncluded.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p>{destination.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Group Size</p>
                    <p>{destination.groupSize}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <p>{destination.type}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Widget */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                <div className="mb-6">
                  <div className="mb-2">
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{checkIn ? 'Your price per person' : 'Starting price per person'}</div>
                    <div className="text-blue-600 text-3xl mb-1">{formatINR(checkIn ? pricing.seasonPerPerson : parsePrice(destination.price))}</div>
                    <div className="text-sm text-gray-600">{destination.duration} package • taxes extra (shown below)</div>
                    {dealPct > 0 && <div className="mt-2 inline-block text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">{dealPct}% deal applied{dealCode ? ` · ${dealCode}` : ''}</div>}
                  </div>
                  <p className="text-sm text-gray-500 mt-3">Fixed {destination.duration.toLowerCase()} itinerary. Price depends on your travel dates and group size.</p>
                </div>

                {/* Date Selection */}
                <div className="mb-6">
                  <SlotPicker destinationId={destination.id} days={days} value={departure?.id} onSelect={handleSelectSlot} />
                </div>

                {/* Guests */}
                <div className="mb-6">
                  <label className="block text-gray-700 mb-2">Number of Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={guests}
                      onChange={(e) => setGuests(Math.min(maxGuests, Math.max(1, parseInt(e.target.value) || 1)))}
                      min="1"
                      max={maxGuests}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Group size: {destination.groupSize} (max {maxGuests})
                  </p>
                </div>

                {/* Price for the selected departure */}
                {departure && (
                  <div className="mb-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                      <div className="flex items-center gap-2 text-green-700">
                        <CheckCircle className="w-5 h-5" />
                        <span>Departure available</span>
                      </div>
                      <p className="text-sm text-green-600">{seatsLeft(departure)} {seatsLeft(departure) === 1 ? 'seat' : 'seats'} left on this date</p>
                      <div className="border-t border-green-200 pt-3 mt-2 bg-white rounded-lg p-3">
                        <PriceSummary p={pricing} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Book Now Button */}
                <button
                  onClick={handleBookNow}
                  disabled={!departure}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {departure ? 'Book Now' : 'Select a departure'}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Free cancellation up to 24 hours before departure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && departure && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-gray-900">{destination.title}</h3>
                <p className="text-sm text-gray-600">{destination.location}</p>
              </div>
              <button
                onClick={() => {
                  setShowBookingModal(false);
                  setBookingStep(1);
                }}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Progress */}
            <div className="px-6 py-4 border-b">
              <div className="flex items-center justify-between">
                {['Review', 'Information', 'Payment'].map((label, index) => (
                  <div key={label} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        bookingStep > index + 1
                          ? 'bg-green-600 text-white'
                          : bookingStep === index + 1
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {bookingStep > index + 1 ? '✓' : index + 1}
                    </div>
                    <span className="ml-2 text-sm">{label}</span>
                    {index < 2 && <div className="w-16 h-0.5 bg-gray-200 mx-4" />}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleConfirmBooking} className="p-6">
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <h4>Booking Summary</h4>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trip starts:</span>
                      <span>{formatDate(checkIn)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trip ends:</span>
                      <span>{formatDate(checkOut)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guests:</span>
                      <span>{guests}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-2 flex justify-between">
                      <span>Total Amount:</span>
                      <span className="text-blue-600">
                        {formatINR(pricing.total)}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Next step: choose how you'd like to pay (UPI, cards, net banking, wallets or EMI).</p>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-4">
                  <h4>Your Information</h4>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={bookingData.name}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={bookingData.email}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={bookingData.phone}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg"
                    required
                  />
                </div>
              )}

              <div className="flex gap-4 mt-6">
                {bookingStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setBookingStep(bookingStep - 1)}
                    className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                >
                  {bookingStep === 2 ? 'Continue to Payment' : 'Continue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}