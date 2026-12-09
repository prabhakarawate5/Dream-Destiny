import { useNavigate } from 'react-router';
import { Ticket, IndianRupee, Armchair, TrendingUp, AlertTriangle, Loader2 } from 'lucide-react';
import { OwnerLayout, slotBadge, slotLabel } from './OwnerLayout';
import { useLoad } from './useLoad';
import { destinations } from '../../data/destinations';
import { formatDate, formatINR } from '../../data/pricing';
import { generateDefaultDepartures, listAllBookings, listDepartures, slotState, seatsLeft } from '../../store/dataService';
import { summarize } from '../../store/ownerStats';

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useLoad(async () => {
    const [deps, bookings] = await Promise.all([listDepartures(), listAllBookings()]);
    return { deps, bookings };
  });

  const body = () => {
    if (loading && !data) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (!data) return null;
    const { deps, bookings } = data;
    const sums = destinations.map((d) => ({ d, s: summarize(d.id, deps, bookings) }));
    const confirmed = bookings.filter((b) => b.status === 'confirmed');
    const revenue = confirmed.reduce((t, b) => t + b.pricing.total, 0);
    const seatsTotal = sums.reduce((t, x) => t + x.s.seatsTotal, 0);
    const seatsBooked = sums.reduce((t, x) => t + x.s.seatsBooked, 0);
    const fillAll = seatsTotal ? Math.round((seatsBooked / seatsTotal) * 100) : 0;
    const alerts = sums.flatMap(({ d, s }) => [
      ...s.upcoming.filter((x) => slotState(x) === 'full').slice(0, 2).map((x) => ({ d, x, kind: 'full' as const })),
      ...s.upcoming.filter((x) => slotState(x) === 'filling').slice(0, 2).map((x) => ({ d, x, kind: 'filling' as const })),
    ]).sort((a, b) => a.x.startDate.localeCompare(b.x.startDate)).slice(0, 8);

    return (
      <div className="space-y-8">
        {deps.length === 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div><p className="text-amber-900">No departure slots yet</p><p className="text-sm text-amber-800">Customers can only book dates you publish. Create 16 weekly slots for every destination in one click (you can edit each later).</p></div>
            <button onClick={async () => { await generateDefaultDepartures(destinations.map((d) => d.id)); reload(); }} className="px-5 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700">Create default slots</button>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Ticket, label: 'Confirmed bookings', value: confirmed.length, tint: 'bg-blue-100 text-blue-600' },
            { icon: IndianRupee, label: 'Revenue (incl. GST)', value: formatINR(revenue), tint: 'bg-green-100 text-green-600' },
            { icon: Armchair, label: 'Seats left (upcoming)', value: seatsTotal - seatsBooked, tint: 'bg-amber-100 text-amber-600' },
            { icon: TrendingUp, label: 'Overall seats filled', value: `${fillAll}%`, tint: 'bg-purple-100 text-purple-600' },
          ].map((k) => (
            <div key={k.label} className="bg-white rounded-xl shadow-sm p-5">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${k.tint}`}><k.icon className="w-5 h-5" /></div>
              <p className="text-2xl text-slate-900">{k.value}</p><p className="text-sm text-slate-500">{k.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center justify-between"><h3>Destinations at a glance</h3><button onClick={() => navigate('/owner/destinations')} className="text-sm text-blue-600 hover:underline">Manage all →</button></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-left"><tr><th className="p-4">Destination</th><th className="p-4">Next departure</th><th className="p-4">Seats left (next)</th><th className="p-4">Full slots</th><th className="p-4 w-40">Filled</th></tr></thead>
                <tbody>
                  {sums.map(({ d, s }) => (
                    <tr key={d.id} onClick={() => navigate(`/owner/destinations/${d.id}`)} className="border-t hover:bg-slate-50 cursor-pointer">
                      <td className="p-4 text-slate-900">{d.title}</td>
                      <td className="p-4">{s.next ? formatDate(s.next.startDate) : '—'}</td>
                      <td className="p-4">{s.next ? `${seatsLeft(s.next)} / ${s.next.capacity}` : '—'}</td>
                      <td className="p-4">{s.full ? <span className="text-red-600">{s.full}</span> : 0}</td>
                      <td className="p-4"><div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full ${s.fillPct >= 80 ? 'bg-red-500' : s.fillPct >= 50 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${s.fillPct}%` }} /></div><span className="text-xs text-slate-500">{s.fillPct}%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-5 border-b flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-500" /><h3>Needs attention</h3></div>
              <div className="p-3">
                {alerts.length === 0 ? <p className="p-3 text-sm text-slate-500">No slots are full or filling fast.</p> : alerts.map(({ d, x, kind }) => (
                  <button key={x.id} onClick={() => navigate(`/owner/destinations/${d.id}`)} className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 text-left">
                    <div><p className="text-sm text-slate-900">{d.title}</p><p className="text-xs text-slate-500">{formatDate(x.startDate)}</p></div>
                    <span className={`text-xs px-2.5 py-1 rounded-full ${slotBadge[kind]}`}>{kind === 'full' ? 'FULL' : `${seatsLeft(x)} left`}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-5 border-b flex items-center justify-between"><h3>Recent bookings</h3><button onClick={() => navigate('/owner/bookings')} className="text-sm text-blue-600 hover:underline">All →</button></div>
              <div className="p-3">
                {bookings.slice(0, 5).map((b) => (
                  <div key={b.id} className="p-3 rounded-lg">
                    <div className="flex justify-between text-sm"><span className="text-slate-900">{b.traveller.name}</span><span>{formatINR(b.pricing.total)}</span></div>
                    <p className="text-xs text-slate-500">{b.title} · {b.guests} guests · {formatDate(b.checkIn)}{b.status === 'cancelled' ? ' · cancelled' : ''}</p>
                  </div>
                ))}
                {!bookings.length && <p className="p-3 text-sm text-slate-500">No bookings yet.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return <OwnerLayout title="Overview" subtitle="Seats, slots and sales across all destinations">{body()}</OwnerLayout>;
}
export { slotLabel };
