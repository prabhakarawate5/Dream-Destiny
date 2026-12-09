import { useMemo, useState } from 'react';
import { Download, Loader2, Search } from 'lucide-react';
import { OwnerLayout } from './OwnerLayout';
import { useLoad } from './useLoad';
import { destinations } from '../../data/destinations';
import { formatDate, formatINR } from '../../data/pricing';
import { listAllBookings, ownerSetBookingStatus } from '../../store/dataService';

export default function OwnerBookings() {
  const { data, loading, error, reload } = useLoad(listAllBookings);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [dest, setDest] = useState('all');
  const [msg, setMsg] = useState('');

  const rows = useMemo(() => (data || []).filter((b) =>
    (status === 'all' || b.status === status) &&
    (dest === 'all' || String(b.refId) === dest && b.kind === 'destination') &&
    (!q || `${b.traveller.name} ${b.traveller.email} ${b.traveller.phone} ${b.confirmationNumber} ${b.title}`.toLowerCase().includes(q.toLowerCase()))
  ), [data, q, status, dest]);

  const total = rows.filter((b) => b.status === 'confirmed').reduce((s, b) => s + b.pricing.total, 0);

  const exportCsv = () => {
    const head = ['Confirmation', 'Booked on', 'Trip', 'Start', 'End', 'Guests', 'Traveller', 'Email', 'Phone', 'Amount (INR)', 'Payment', 'Transaction', 'Status'];
    const esc = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = rows.map((b) => [b.confirmationNumber, b.createdAt.slice(0, 10), b.title, b.checkIn, b.checkOut, b.guests, b.traveller.name, b.traveller.email, b.traveller.phone, b.pricing.total, b.payment.method, b.payment.transactionId, b.status].map(esc).join(','));
    const blob = new Blob([[head.map(esc).join(','), ...lines].join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bookings-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  };

  const setSt = async (id: string, s: 'confirmed' | 'cancelled') => {
    try { await ownerSetBookingStatus(id, s); setMsg(''); await reload(); } catch (e: any) { setMsg(e.message); }
  };

  return (
    <OwnerLayout title="Bookings" subtitle="Every booking from customers" actions={<button onClick={exportCsv} className="flex items-center gap-2 px-4 py-2.5 border rounded-lg hover:bg-slate-50 text-sm"><Download className="w-4 h-4" />Export CSV</button>}>
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-5 border-b flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[220px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone, reference…" className="w-full pl-9 pr-3 py-2.5 border rounded-lg" /></div>
          <select value={dest} onChange={(e) => setDest(e.target.value)} className="px-3 py-2.5 border rounded-lg"><option value="all">All destinations</option>{destinations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2.5 border rounded-lg"><option value="all">All statuses</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option></select>
          <p className="text-sm text-slate-600 ml-auto">{rows.length} bookings · <strong>{formatINR(total)}</strong> confirmed revenue</p>
        </div>
        {msg && <p className="p-3 text-sm text-red-600">{msg}</p>}
        {loading && !data ? <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div> : error ? <p className="p-5 text-red-600">{error}</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-left"><tr><th className="p-4">Ref</th><th className="p-4">Traveller</th><th className="p-4">Trip</th><th className="p-4">Dates</th><th className="p-4">Guests</th><th className="p-4">Amount</th><th className="p-4">Payment</th><th className="p-4">Status</th><th className="p-4"></th></tr></thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.id} className="border-t align-top">
                    <td className="p-4 whitespace-nowrap">{b.confirmationNumber}<br /><span className="text-xs text-slate-500">{formatDate(b.createdAt.slice(0, 10))}</span></td>
                    <td className="p-4">{b.traveller.name}<br /><span className="text-xs text-slate-500">{b.traveller.phone}<br />{b.traveller.email}</span></td>
                    <td className="p-4">{b.title}</td>
                    <td className="p-4 whitespace-nowrap">{formatDate(b.checkIn)}<br /><span className="text-xs text-slate-500">→ {formatDate(b.checkOut)}</span></td>
                    <td className="p-4">{b.guests}</td>
                    <td className="p-4 whitespace-nowrap">{formatINR(b.pricing.total)}</td>
                    <td className="p-4"><span className="capitalize">{b.payment.method}</span><br /><span className="text-xs text-slate-500">{b.payment.transactionId}</span></td>
                    <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs ${b.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{b.status}</span></td>
                    <td className="p-4 text-right">
                      {b.status === 'confirmed'
                        ? <button onClick={() => { if (window.confirm('Cancel this booking? The seats become available again.')) setSt(b.id, 'cancelled'); }} className="text-red-600 hover:underline">Cancel</button>
                        : <button onClick={() => setSt(b.id, 'confirmed')} className="text-blue-600 hover:underline">Restore</button>}
                    </td>
                  </tr>
                ))}
                {!rows.length && <tr><td colSpan={9} className="p-10 text-center text-slate-500">No bookings match.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </OwnerLayout>
  );
}
