import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, ChevronDown, ChevronRight, ImagePlus, Link2, Loader2, Trash2, Info } from 'lucide-react';
import { OwnerLayout, slotBadge, slotLabel } from './OwnerLayout';
import { useLoad } from './useLoad';
import { destinations } from '../../data/destinations';
import { addDays, formatDate, formatINR, parseMaxGuests, parsePrice } from '../../data/pricing';
import {
  addDeparture, addImageFile, addImageUrl, deleteDeparture, deleteImage, generateDefaultDepartures,
  listAllBookings, listDepartures, listImages, seatsLeft, slotState, todayISO, updateDeparture,
} from '../../store/dataService';
import { summarize } from '../../store/ownerStats';
import { isCloud } from '../../lib/supabase';

export default function OwnerDestinationDetail() {
  const navigate = useNavigate();
  const id = parseInt(useParams().id || '0');
  const dest = destinations.find((d) => d.id === id);
  const { data, loading, error, reload } = useLoad(async () => ({
    deps: await listDepartures(id), bookings: await listAllBookings(), images: await listImages(id),
  }), [id]);

  const [showPast, setShowPast] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newCap, setNewCap] = useState(dest ? parseMaxGuests(dest.groupSize) : 12);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  if (!dest) return <OwnerLayout title="Not found"><p>Destination not found.</p></OwnerLayout>;

  const run = async (fn: () => Promise<unknown>, okText?: string) => {
    setBusy(true); setMsg(null);
    try { await fn(); if (okText) setMsg({ ok: true, text: okText }); await reload(); }
    catch (e: any) { setMsg({ ok: false, text: e.message || 'Failed' }); }
    finally { setBusy(false); }
  };

  const deps = data?.deps || [];
  const bookings = (data?.bookings || []).filter((b) => b.kind === 'destination' && b.refId === id);
  const s = data ? summarize(id, deps, data.bookings) : null;
  const shown = deps.filter((d) => showPast || d.startDate >= todayISO());
  const guestsOf = (depId: string) => bookings.filter((b) => b.departureId === depId);

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    run(async () => { for (const f of Array.from(files)) await addImageFile(id, f); }, `${files.length} photo(s) added`);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <OwnerLayout title={dest.title} subtitle={`${dest.location} · ${dest.duration} · ${formatINR(parsePrice(dest.price))} per person · max group ${parseMaxGuests(dest.groupSize)}`}
      actions={<button onClick={() => navigate('/owner/destinations')} className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"><ArrowLeft className="w-4 h-4" />All destinations</button>}>
      {loading && !data ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div> : error ? <p className="text-red-600">{error}</p> : (
        <div className="space-y-8">
          {s && (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[['Upcoming slots', s.upcoming.length], ['Seats booked', s.seatsBooked], ['Seats left', s.seatsLeft], ['Full slots', s.full], ['Revenue', formatINR(s.revenue)]].map(([l, v]) => (
                <div key={l as string} className="bg-white rounded-xl shadow-sm p-4"><p className="text-2xl text-slate-900">{v}</p><p className="text-sm text-slate-500">{l}</p></div>
              ))}
            </div>
          )}

          {msg && <div className={`text-sm p-3 rounded-lg ${msg.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{msg.text}</div>}

          {/* ------- Slots ------- */}
          <section className="bg-white rounded-xl shadow-sm">
            <div className="p-5 border-b flex flex-wrap items-center justify-between gap-3">
              <h3>Departure slots</h3>
              <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />Show past slots</label>
            </div>

            <form className="p-5 border-b bg-slate-50 flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); if (newDate) run(() => addDeparture(id, newDate, newCap), 'Slot added'); }}>
              <div><label className="block text-xs text-slate-500 mb-1">New start date</label><input type="date" min={todayISO()} value={newDate} onChange={(e) => setNewDate(e.target.value)} required className="px-3 py-2 border rounded-lg" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">Seats</label><input type="number" min={1} value={newCap} onChange={(e) => setNewCap(Math.max(1, +e.target.value))} className="w-24 px-3 py-2 border rounded-lg" /></div>
              <button disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-300">Add slot</button>
              <button type="button" disabled={busy} onClick={() => run(() => generateDefaultDepartures([id]), 'Weekly slots added for the next 16 weeks')} className="px-4 py-2 border rounded-lg hover:bg-white">+ Add 16 weekly slots</button>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-left"><tr><th className="p-4"></th><th className="p-4">Start date</th><th className="p-4">Ends</th><th className="p-4">Seats</th><th className="p-4">Booked</th><th className="p-4">Left</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead>
                <tbody>
                  {shown.map((d) => {
                    const st = slotState(d);
                    const g = guestsOf(d.id).filter((b) => b.status === 'confirmed');
                    return (
                      <>
                        <tr key={d.id} className="border-t">
                          <td className="p-4 w-8"><button onClick={() => setOpen(open === d.id ? null : d.id)} className="text-slate-400 hover:text-slate-700" aria-label="Show guests">{open === d.id ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}</button></td>
                          <td className="p-4 text-slate-900">{formatDate(d.startDate)}</td>
                          <td className="p-4 text-slate-500">{formatDate(addDays(d.startDate, parseInt(dest.duration) - 1))}</td>
                          <td className="p-4"><input type="number" min={Math.max(1, d.booked)} defaultValue={d.capacity} key={d.id + d.capacity} disabled={st === 'past'}
                            onBlur={(e) => { const v = +e.target.value; if (v !== d.capacity && v >= d.booked && v > 0) run(() => updateDeparture(d.id, { capacity: v }), 'Seats updated'); else e.target.value = String(d.capacity); }}
                            className="w-20 px-2 py-1 border rounded" /></td>
                          <td className="p-4">{d.booked}</td>
                          <td className="p-4">{seatsLeft(d)}</td>
                          <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs ${slotBadge[st]}`}>{slotLabel[st]}</span></td>
                          <td className="p-4 text-right whitespace-nowrap">
                            {st !== 'past' && <button disabled={busy} onClick={() => run(() => updateDeparture(d.id, { status: d.status === 'open' ? 'closed' : 'open' }))} className="px-3 py-1.5 border rounded-lg mr-2 hover:bg-slate-50">{d.status === 'open' ? 'Close' : 'Reopen'}</button>}
                            <button disabled={busy} onClick={() => { if (window.confirm('Delete this slot?')) run(() => deleteDeparture(d.id), 'Slot deleted'); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" aria-label="Delete slot"><Trash2 className="w-4 h-4" /></button>
                          </td>
                        </tr>
                        {open === d.id && (
                          <tr key={d.id + 'g'} className="bg-slate-50">
                            <td></td>
                            <td colSpan={7} className="p-4">
                              {g.length === 0 ? <p className="text-slate-500">No confirmed bookings on this date yet.</p> : (
                                <table className="w-full text-sm"><thead className="text-slate-500 text-left"><tr><th className="py-1">Traveller</th><th>Phone</th><th>Email</th><th>Guests</th><th>Paid</th></tr></thead>
                                  <tbody>{g.map((b) => <tr key={b.id} className="border-t"><td className="py-1.5">{b.traveller.name}</td><td>{b.traveller.phone}</td><td>{b.traveller.email}</td><td>{b.guests}</td><td>{formatINR(b.pricing.total)}</td></tr>)}</tbody></table>
                              )}
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                  {!shown.length && <tr><td colSpan={8} className="p-8 text-center text-slate-500">No slots yet – add one above.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>

          {/* ------- Photos ------- */}
          <section className="bg-white rounded-xl shadow-sm">
            <div className="p-5 border-b"><h3>Photos for this destination ({data?.images.length || 0} added by you)</h3></div>
            <div className="p-5 space-y-4">
              <div className="bg-blue-50 text-blue-900 text-sm rounded-lg p-4 flex gap-3">
                <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p>Photos you add appear first in the customer gallery. For <strong>Instagram photos</strong>: save or download the originals from your own account to your phone/computer, then upload them here. (Instagram does not allow websites to pull photos automatically, and only post photos you own or have permission to use.)</p>
              </div>
              {!isCloud && <p className="text-xs text-amber-700">Demo mode: photos are stored in this browser. Connect Supabase to store them online for all visitors.</p>}
              <div className="flex flex-wrap gap-3">
                <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
                <button disabled={busy} onClick={() => fileRef.current?.click()} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-300">
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}Upload photos
                </button>
                <form className="flex gap-2 flex-1 min-w-[260px]" onSubmit={(e) => { e.preventDefault(); if (url) { run(() => addImageUrl(id, url.trim()), 'Photo added'); setUrl(''); } }}>
                  <div className="relative flex-1"><Link2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…or paste an image link (https://…)" className="w-full pl-9 pr-3 py-2.5 border rounded-lg" /></div>
                  <button disabled={busy || !url} className="px-4 py-2.5 border rounded-lg hover:bg-slate-50 disabled:opacity-50">Add</button>
                </form>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {data?.images.map((img) => (
                  <div key={img.id} className="relative group aspect-square rounded-lg overflow-hidden bg-slate-100">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => { if (window.confirm('Remove this photo?')) run(() => deleteImage(img), 'Photo removed'); }} className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove photo"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
                {!data?.images.length && <p className="col-span-full text-sm text-slate-500">No photos added yet. The website's default photos are still shown to customers.</p>}
              </div>
            </div>
          </section>

          {/* ------- Bookings ------- */}
          <section className="bg-white rounded-xl shadow-sm">
            <div className="p-5 border-b"><h3>All bookings for this destination ({bookings.length})</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-left"><tr><th className="p-4">Traveller</th><th className="p-4">Departure</th><th className="p-4">Guests</th><th className="p-4">Amount</th><th className="p-4">Status</th></tr></thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-t"><td className="p-4">{b.traveller.name}<br /><span className="text-xs text-slate-500">{b.traveller.phone}</span></td><td className="p-4">{formatDate(b.checkIn)}</td><td className="p-4">{b.guests}</td><td className="p-4">{formatINR(b.pricing.total)}</td>
                      <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs ${b.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{b.status}</span></td></tr>
                  ))}
                  {!bookings.length && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No bookings yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </OwnerLayout>
  );
}
