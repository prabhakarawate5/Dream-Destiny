import { useEffect, useState } from 'react';
import { Loader2, Users } from 'lucide-react';
import { Departure, listDepartures, seatsLeft, slotState, todayISO } from '../store/dataService';
import { addDays, formatDate } from '../data/pricing';

interface Props {
  destinationId: number;
  days: number;
  value?: string; // selected departure id
  onSelect: (dep: Departure | null) => void;
}

/** Customers pick a real departure date; seats left are shown live. */
export function SlotPicker({ destinationId, days, value, onSelect }: Props) {
  const [slots, setSlots] = useState<Departure[] | null>(null);
  const [err, setErr] = useState('');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let alive = true;
    listDepartures(destinationId)
      .then((d) => {
        if (!alive) return;
        const earliest = addDays(todayISO(), 2);
        setSlots(d.filter((x) => x.startDate >= earliest && x.status === 'open'));
      })
      .catch((e) => alive && setErr(e.message || 'Could not load departures'));
    return () => { alive = false; };
  }, [destinationId]);

  if (err) return <p className="text-sm text-red-600">{err}</p>;
  if (!slots) return <div className="flex items-center gap-2 text-gray-500 text-sm py-3"><Loader2 className="w-4 h-4 animate-spin" />Loading departures…</div>;
  if (!slots.length) return <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">No departures are scheduled right now. Please check back soon.</p>;

  const visible = showAll ? slots : slots.slice(0, 6);
  const selected = slots.find((s) => s.id === value);

  return (
    <div>
      <label className="block text-gray-700 mb-2">Choose your departure</label>
      <div className="grid grid-cols-2 gap-2">
        {visible.map((s) => {
          const left = seatsLeft(s);
          const state = slotState(s);
          const full = state === 'full';
          const active = s.id === value;
          return (
            <button
              type="button" key={s.id} disabled={full}
              onClick={() => onSelect(active ? null : s)}
              className={`text-left p-3 rounded-lg border transition-colors ${active ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : full ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed' : 'border-gray-300 hover:border-blue-400'}`}
            >
              <p className="text-sm text-gray-900">{formatDate(s.startDate)}</p>
              <p className={`text-xs flex items-center gap-1 mt-1 ${full ? 'text-red-600' : state === 'filling' ? 'text-amber-600' : 'text-green-600'}`}>
                <Users className="w-3 h-3" />{full ? 'Sold out' : state === 'filling' ? `Only ${left} left` : `${left} seats left`}
              </p>
            </button>
          );
        })}
      </div>
      {slots.length > 6 && (
        <button type="button" onClick={() => setShowAll(!showAll)} className="mt-2 text-sm text-blue-600 hover:underline">
          {showAll ? 'Show fewer dates' : `Show all ${slots.length} dates`}
        </button>
      )}
      {selected && (
        <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg text-sm mt-3">
          <span className="text-gray-700">{days}-day package · ends</span>
          <span className="text-blue-600">{formatDate(addDays(selected.startDate, days - 1))}</span>
        </div>
      )}
    </div>
  );
}
