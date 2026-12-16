import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { PriceSummary } from '../components/PriceSummary';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  Smartphone, CreditCard, Landmark, Wallet, Lock, Loader2, ArrowLeft, MapPin, Calendar, Users, AlertTriangle, CheckCircle2,
} from 'lucide-react';
import { calculatePrice, formatDate, formatINR } from '../data/pricing';
import { clearDraft, getCurrentUser, getDraft, useAuthReady } from '../store/userStore';
import { createBookingRecord, listDepartures, seatsLeft } from '../store/dataService';
import {
  BANKS, WALLETS, UPI_APPS, PAYMENT_MODE, PaymentMethod,
  cardBrand, luhn, processPayment, validExpiry, validUPI,
} from '../services/paymentService';

const METHODS: { id: PaymentMethod; label: string; sub: string; icon: any }[] = [
  { id: 'upi', label: 'UPI', sub: 'Google Pay, PhonePe, Paytm, BHIM', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay, Amex', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', sub: 'All major Indian banks', icon: Landmark },
  { id: 'wallet', label: 'Wallets', sub: 'Paytm, PhonePe, Amazon Pay & more', icon: Wallet },
];

const input = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function Checkout() {
  const navigate = useNavigate();
  const ready = useAuthReady();
  const user = getCurrentUser();
  const draft = useMemo(() => getDraft(), []);

  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [bank, setBank] = useState('');
  const [wallet, setWallet] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!draft) { navigate('/', { replace: true }); return; }
    if (!user) navigate('/signin', { replace: true, state: { from: '/checkout' } });
  }, [ready, draft, user, navigate]);

  if (!ready || !draft || !user) return null;

  const pricing = calculatePrice({
    basePrice: draft.basePrice, type: draft.type, checkIn: draft.checkIn,
    guests: draft.guests, dealPct: draft.dealPct, useSeasons: draft.useSeasons,
  });

  const fmtCard = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const fmtExpiry = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; };

  // returns a safe, display-only payment detail or throws a friendly error
  const validate = (): string => {
    const cardChecks = () => {
      if (!luhn(card.number)) throw new Error('Please enter a valid card number.');
      if (card.name.trim().length < 2) throw new Error('Please enter the name on the card.');
      if (!validExpiry(card.expiry)) throw new Error('Card expiry date is invalid or expired.');
      if (!/^\d{3,4}$/.test(card.cvv)) throw new Error('Please enter a valid CVV.');
      return `${cardBrand(card.number)} •••• ${card.number.replace(/\D/g, '').slice(-4)}`;
    };
    if (method === 'upi') {
      if (!validUPI(upiId)) throw new Error('Please enter a valid UPI ID (e.g. name@okhdfcbank).');
      return `${upiApp} · ${upiId.trim()}`;
    }
    if (method === 'card') return cardChecks();
    if (method === 'netbanking') { if (!bank) throw new Error('Please select your bank.'); return bank; }
    if (!wallet) throw new Error('Please select a wallet.');
    return wallet;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    let detail = '';
    try { detail = validate(); } catch (err: any) { setError(err.message); return; }
    if (!agree) { setError('Please accept the booking terms to continue.'); return; }

    setPaying(true);
    try {
      // Re-check seats right before charging so nobody pays for a sold-out slot
      if (draft.departureId) {
        const dep = (await listDepartures(draft.refId)).find((d) => d.id === draft.departureId);
        if (!dep || dep.status === 'closed') throw new Error('Sorry, this departure is no longer available. Please choose another date.');
        if (seatsLeft(dep) < draft.guests) throw new Error(`Only ${seatsLeft(dep)} seat(s) are left on this date. Please reduce guests or pick another date.`);
      }
      const result = await processPayment({ method, amount: pricing.total, detail });
      if (!result.success) throw new Error(result.message || 'Payment failed. Please try another method.');

      // Only the payment METHOD name + masked detail are stored – never card numbers or CVV.
      const booking = await createBookingRecord(draft, pricing, {
        method, detail, transactionId: result.transactionId, paidAt: new Date().toISOString(), mode: result.mode,
      });
      const id = booking.id;
      clearDraft();
      navigate(`/receipt/${encodeURIComponent(id)}?new=1`, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Payment failed. Please try again.');
      setPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-8 text-sm">
          {['Trip details', 'Traveller info', 'Payment'].map((l, i) => (
            <div key={l} className="flex items-center gap-3">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${i < 2 ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}`}>{i < 2 ? '✓' : 3}</span>
              <span className={i === 2 ? 'text-gray-900' : 'text-gray-500'}>{l}</span>
              {i < 2 && <span className="w-10 h-px bg-gray-300" />}
            </div>
          ))}
        </div>

        {PAYMENT_MODE === 'demo' && (
          <div className="flex gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-4 mb-6 text-sm">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <p><strong>Demo mode:</strong> payments are simulated and no money is charged. Do not enter real card details.</p>
          </div>
        )}

        <form onSubmit={handlePay} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment methods */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b"><h2 className="text-gray-900">Choose payment method</h2></div>
            <div className="grid md:grid-cols-[240px_1fr]">
              <div className="md:border-r bg-gray-50">
                {METHODS.map((m) => {
                  return (
                    <button
                      type="button" key={m.id}
                      onClick={() => { setMethod(m.id); setError(''); }}
                      className={`w-full flex items-start gap-3 p-4 text-left border-b last:border-b-0 transition-colors ${method === m.id ? 'bg-white border-l-4 border-l-blue-600' : 'hover:bg-white border-l-4 border-l-transparent'} `}
                    >
                      <m.icon className={`w-5 h-5 mt-0.5 ${method === m.id ? 'text-blue-600' : 'text-gray-500'}`} />
                      <div>
                        <p className="text-gray-900 text-sm">{m.label}</p>
                        <p className="text-xs text-gray-500">{m.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 space-y-5">
                {method === 'upi' && (
                  <>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Pick your UPI app</p>
                      <div className="flex flex-wrap gap-2">
                        {UPI_APPS.map((a) => (
                          <button type="button" key={a} onClick={() => setUpiApp(a)} className={`px-4 py-2 rounded-full border text-sm ${upiApp === a ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>{a}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">UPI ID</label>
                      <input className={input} placeholder="yourname@okhdfcbank" value={upiId} onChange={(e) => setUpiId(e.target.value)} autoComplete="off" />
                      <p className="text-xs text-gray-500 mt-2">A payment request will be sent to your UPI app to approve.</p>
                    </div>
                  </>
                )}

                {method === 'card' && (
                  <>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">Card number</label>
                      <div className="relative">
                        <input className={input} inputMode="numeric" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: fmtCard(e.target.value) })} autoComplete="cc-number" />
                        {card.number && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">{cardBrand(card.number)}</span>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">Name on card</label>
                      <input className={input} placeholder="As printed on the card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} autoComplete="cc-name" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">Expiry (MM/YY)</label>
                        <input className={input} inputMode="numeric" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: fmtExpiry(e.target.value) })} autoComplete="cc-exp" />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">CVV</label>
                        <input className={input} type="password" inputMode="numeric" maxLength={4} placeholder="•••" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '') })} autoComplete="cc-csc" />
                      </div>
                    </div>
                  </>
                )}

                {method === 'netbanking' && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Select your bank</p>
                    <div className="grid grid-cols-2 gap-2">
                      {BANKS.map((b) => (
                        <button type="button" key={b} onClick={() => setBank(b)} className={`p-3 rounded-lg border text-sm text-left ${bank === b ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>{b}</button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-3">You will be redirected to your bank to complete the payment.</p>
                  </div>
                )}

                {method === 'wallet' && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Select a wallet</p>
                    <div className="grid grid-cols-2 gap-2">
                      {WALLETS.map((w) => (
                        <button type="button" key={w} onClick={() => setWallet(w)} className={`p-3 rounded-lg border text-sm text-left ${wallet === w ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>{w}</button>
                      ))}
                    </div>
                  </div>
                )}

                <label className="flex items-start gap-3 text-sm text-gray-600 pt-2">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />
                  <span>I confirm the traveller details are correct and accept the booking terms and cancellation policy (free cancellation up to 24 hours before departure).</span>
                </label>

                {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}

                <button type="submit" disabled={paying} className="w-full py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center gap-2 transition-colors">
                  {paying ? (<><Loader2 className="w-5 h-5 animate-spin" /> Processing payment…</>) : (<><Lock className="w-4 h-4" /> Pay {formatINR(pricing.total)}</>)}
                </button>
                <p className="text-xs text-gray-500 text-center">🔒 Card details are never stored on our servers.</p>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="mb-4 text-gray-900">Order summary</h3>
              <div className="flex gap-3 mb-4">
                <ImageWithFallback src={draft.image} alt={draft.title} className="w-20 h-20 rounded-lg object-cover" />
                <div>
                  <p className="text-gray-900">{draft.title}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{draft.location}</p>
                </div>
              </div>
              <div className="text-sm space-y-1.5 mb-4 pb-4 border-b text-gray-600">
                <p className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {formatDate(draft.checkIn)} → {formatDate(draft.checkOut)}</p>
                <p className="flex items-center gap-2"><Users className="w-4 h-4" /> {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'}</p>
                <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> {draft.traveller.name}</p>
                {draft.dealCode && <p className="text-green-700">Deal {draft.dealCode} applied</p>}
              </div>
              <PriceSummary p={pricing} />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
