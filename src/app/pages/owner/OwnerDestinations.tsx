import { useNavigate } from 'react-router';
import { Loader2 } from 'lucide-react';
import { OwnerLayout } from './OwnerLayout';
import { useLoad } from './useLoad';
import { destinations } from '../../data/destinations';
import { formatDate, formatINR, parseMaxGuests } from '../../data/pricing';
import { generateDefaultDepartures, listAllBookings, listDepartures, seatsLeft } from '../../store/dataService';
import { summarize } from '../../store/ownerStats';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function OwnerDestinations() {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useLoad(async () => ({ deps: await listDepartures(), bookings: await listAllBookings() }));

  return (
    <OwnerLayout title="Destinations & Slots" subtitle="Seats left, sold-out dates and bookings for every destination"
      actions={<button onClick={async () => { await generateDefaultDepartures(destinations.map((d) => d.id)); reload(); }} className="px-4 py-2.5 border rounded-lg text-sm hover:bg-slate-50">+ Add missing weekly slots (all)</button>}>
      {loading && !data ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div> : error ? <p className="text-red-600">{error}</p> : data && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {destinations.map((d) => {
            const s = summarize(d.id, data.deps, data.bookings);
            return (
              <div key={d.id} onClick={() => navigate(`/owner/destinations/${d.id}`)} className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex gap-4 p-4">
                  <ImageWithFallback src={d.image} alt={d.title} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <h3 className="text-slate-900 truncate">{d.title}</h3>
                    <p className="text-sm text-slate-500">{d.location} · {d.duration}</p>
                    <p className="text-sm text-slate-500">{formatINR(parseInt(d.price.replace(/\D/g, '')))} / person · max {parseMaxGuests(d.groupSize)}</p>
                  </div>
                </div>
                <div className="px-4 pb-2">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full ${s.fillPct >= 80 ? 'bg-red-500' : s.fillPct >= 50 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${s.fillPct}%` }} /></div>
                  <p className="text-xs text-slate-500 mt-1">{s.seatsBooked} of {s.seatsTotal} upcoming seats booked ({s.fillPct}%)</p>
                </div>
                <div className="grid grid-cols-3 text-center border-t text-sm">
                  <div className="p-3"><p className="text-slate-900">{s.seatsLeft}</p><p className="text-xs text-slate-500">seats left</p></div>
                  <div className="p-3 border-x"><p className={s.full ? 'text-red-600' : 'text-slate-900'}>{s.full}</p><p className="text-xs text-slate-500">full slots</p></div>
                  <div className="p-3"><p className="text-slate-900">{s.bookings}</p><p className="text-xs text-slate-500">bookings</p></div>
                </div>
                <div className="px-4 py-3 bg-slate-50 text-xs text-slate-600">
                  {s.next ? <>Next: <strong>{formatDate(s.next.startDate)}</strong> · {seatsLeft(s.next)} seats left</> : 'No upcoming slots – open to add some'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </OwnerLayout>
  );
}
