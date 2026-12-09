import { useParams, useNavigate, useSearchParams } from 'react-router';
import { Navbar } from '../components/Navbar';
import { PriceSummary } from '../components/PriceSummary';
import { CheckCircle2, Printer, ArrowLeft, Download } from 'lucide-react';
import { getBooking, getCurrentUser, useStoreVersion, useAuthReady } from '../store/userStore';
import { formatDate, formatINR } from '../data/pricing';
import { company } from '../data/company';

const methodLabel: Record<string, string> = { upi: 'UPI', card: 'Credit / Debit Card', netbanking: 'Net Banking', wallet: 'Wallet' };

export default function Receipt() {
  useStoreVersion();
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const ready = useAuthReady();
  const user = getCurrentUser();
  const b = id ? getBooking(decodeURIComponent(id)) : undefined;

  if (!ready) return null;
  if (!user || !b) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-xl mx-auto py-24 px-4 text-center">
          <h2 className="mb-3">Receipt not found</h2>
          <p className="text-gray-600 mb-6">{user ? 'We could not find this booking on this device.' : 'Please sign in to view your receipts.'}</p>
          <button onClick={() => navigate(user ? '/profile?tab=bookings' : '/signin', { state: { from: window.location.pathname } })} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
            {user ? 'My bookings' : 'Sign in'}
          </button>
        </div>
      </div>
    );
  }

  const isNew = params.get('new') === '1';
  const cancelled = b.status === 'cancelled';
  const receiptNo = 'RCPT-' + b.confirmationNumber.replace(/^CONF-/, '');

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
          <button onClick={() => navigate('/profile?tab=bookings')} className="flex items-center gap-2 text-gray-600 hover:text-blue-600"><ArrowLeft className="w-4 h-4" /> My bookings</button>
          <div className="flex gap-3">
            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white hover:bg-gray-50"><Printer className="w-4 h-4" /> Print</button>
            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Download className="w-4 h-4" /> Save as PDF</button>
          </div>
        </div>

        {isNew && !cancelled && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6 flex gap-4 print:hidden">
            <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-green-800">Booking confirmed!</h3>
              <p className="text-green-700 text-sm mt-1">Your payment was successful. Your confirmation number is <strong>{b.confirmationNumber}</strong>. Keep this receipt for your records.</p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md p-8 print:shadow-none print:p-0">
          <div className="flex justify-between items-start border-b pb-6 mb-6">
            <div>
              <h2 className="text-blue-600">{company.name}</h2>
              <p className="text-sm text-gray-500">{company.legalName}</p>
              <p className="text-sm text-gray-500">{company.address}</p>
              <p className="text-sm text-gray-500">{company.email} · {company.phone}</p>
              <p className="text-sm text-gray-500">GSTIN: {company.gstin}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Payment receipt</p>
              <p className="text-gray-900">{receiptNo}</p>
              <p className="text-sm text-gray-500">{formatDate(b.payment.paidAt.slice(0, 10))}</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${cancelled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{cancelled ? 'CANCELLED' : 'PAID'}</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6 text-sm">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Billed to</p>
              <p className="text-gray-900">{b.traveller.name}</p>
              <p className="text-gray-600">{b.traveller.email}</p>
              <p className="text-gray-600">{b.traveller.phone}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Booking</p>
              <p className="text-gray-900">{b.title}</p>
              <p className="text-gray-600">{b.location}</p>
              <p className="text-gray-600">{formatDate(b.checkIn)} → {formatDate(b.checkOut)} · {b.guests} {b.guests === 1 ? 'guest' : 'guests'}</p>
              <p className="text-gray-600">Confirmation: {b.confirmationNumber}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-5 mb-6"><PriceSummary p={b.pricing} showTrust={false} /></div>

          <div className="grid sm:grid-cols-2 gap-6 text-sm border-t pt-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Payment details</p>
              <p className="text-gray-900">{methodLabel[b.payment.method] || b.payment.method}</p>
              <p className="text-gray-600">{b.payment.detail}</p>
              <p className="text-gray-600">Transaction ID: {b.payment.transactionId}</p>
              <p className="text-gray-600">Amount: {formatINR(b.pricing.total)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Cancellation policy</p>
              <p className="text-gray-600">Free cancellation up to 24 hours before departure. Refunds go to the original payment method.</p>
              {cancelled && b.cancelledAt && <p className="text-red-600 mt-1">Cancelled on {formatDate(b.cancelledAt.slice(0, 10))}</p>}
            </div>
          </div>

          {b.payment.mode === 'demo' && (
            <p className="text-xs text-amber-700 bg-amber-50 rounded p-3 mt-6">Demo receipt – generated in test mode; no real payment was taken.</p>
          )}
          <p className="text-xs text-gray-400 text-center mt-8">This is a computer-generated receipt. Thank you for travelling with {company.name}!</p>
        </div>
      </div>
    </div>
  );
}
