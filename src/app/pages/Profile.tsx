import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Navbar } from '../components/Navbar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { SaveButton } from '../components/SaveButton';
import { destinations } from '../data/destinations';
import { formatDate, formatINR } from '../data/pricing';
import {
  User as UserIcon, Ticket, Heart, Plane, Receipt as ReceiptIcon, Settings as SettingsIcon, MapPin, Calendar, Users, Star,
  CheckCircle2, XCircle, Printer, LogOut, Trash2, KeyRound, Bell, Check,
} from 'lucide-react';
import {
  useAuthReady, getCurrentUser, getBookings, getSaved, getVisited, toggleVisited, cancelBooking, getSettings, saveSettings,
  updateUser, changePassword, deleteAccount, logout, useStoreVersion, StoredBooking, Settings,
} from '../store/userStore';

type Tab = 'bookings' | 'travelled' | 'saved' | 'receipts' | 'settings';
const TABS: { id: Tab; label: string; icon: any }[] = [
  { id: 'bookings', label: 'Bookings', icon: Ticket },
  { id: 'travelled', label: 'Travelled', icon: Plane },
  { id: 'saved', label: 'Saved', icon: Heart },
  { id: 'receipts', label: 'Receipts', icon: ReceiptIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];
const INTERESTS = ['Beaches', 'Mountains', 'Heritage', 'Adventure', 'Wildlife', 'Spiritual', 'Food', 'Photography'];
const todayISO = () => new Date().toISOString().slice(0, 10);
const input = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function Profile() {
  useStoreVersion();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const ready = useAuthReady();
  const user = getCurrentUser();
  const tab = (TABS.find((t) => t.id === params.get('tab'))?.id || 'bookings') as Tab;

  useEffect(() => { if (ready && !user) navigate('/signin', { replace: true, state: { from: '/profile' } }); }, [ready, user, navigate]);
  if (!ready || !user) return null;

  const bookings = getBookings();
  const today = todayISO();
  const upcoming = bookings.filter((b) => b.status === 'confirmed' && b.checkOut >= today);
  const completed = bookings.filter((b) => b.status === 'confirmed' && b.checkOut < today);
  const saved = getSaved().map((id) => destinations.find((d) => d.id === id)).filter(Boolean) as typeof destinations;
  const visitedIds = getVisited();
  const spent = bookings.filter((b) => b.status === 'confirmed').reduce((s, b) => s + b.pricing.total, 0);

  const travelledIds = Array.from(new Set([...completed.filter((b) => b.kind === 'destination').map((b) => b.refId), ...visitedIds]));
  const travelled = travelledIds.map((id) => destinations.find((d) => d.id === id)).filter(Boolean) as typeof destinations;

  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const stats = [
    { label: 'Trips taken', value: travelled.length },
    { label: 'Upcoming', value: upcoming.length },
    { label: 'Saved', value: saved.length },
    { label: 'Total spent', value: formatINR(spent) },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-3xl">{initials}</div>
          <div className="text-center sm:text-left">
            <h1 className="text-white">{user.name}</h1>
            <p className="text-white/80">{user.email}{user.phone ? ` · ${user.phone}` : ''}</p>
            <p className="text-white/60 text-sm">Member since {formatDate(user.createdAt.slice(0, 10))}{user.city ? ` · ${user.city}` : ''}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl shadow-md p-5 text-center">
              <p className="text-2xl text-blue-600">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setParams({ tab: t.id })}
              className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-colors ${tab === t.id ? 'bg-blue-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'bookings' && <BookingsTab bookings={bookings} navigate={navigate} />}
        {tab === 'travelled' && <TravelledTab travelled={travelled} completed={completed} visitedIds={visitedIds} navigate={navigate} />}
        {tab === 'saved' && <SavedTab saved={saved} navigate={navigate} />}
        {tab === 'receipts' && <ReceiptsTab bookings={bookings} navigate={navigate} />}
        {tab === 'settings' && <SettingsTab />}
      </div>
    </div>
  );
}

function Empty({ icon: Icon, title, text, cta, onClick }: any) {
  return (
    <div className="bg-white rounded-xl shadow-md p-12 text-center">
      <Icon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
      <h3 className="mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{text}</p>
      {cta && <button onClick={onClick} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">{cta}</button>}
    </div>
  );
}

function BookingsTab({ bookings, navigate }: { bookings: StoredBooking[]; navigate: any }) {
  const today = todayISO();
  if (!bookings.length) return <Empty icon={Ticket} title="No bookings yet" text="When you book a trip it will show up here." cta="Explore trips" onClick={() => navigate('/trips')} />;

  const statusOf = (b: StoredBooking) => b.status === 'cancelled' ? ['Cancelled', 'bg-red-100 text-red-700'] : b.checkOut < today ? ['Completed', 'bg-gray-100 text-gray-700'] : ['Upcoming', 'bg-green-100 text-green-700'];
  const canCancel = (b: StoredBooking) => b.status === 'confirmed' && new Date(b.checkIn + 'T00:00:00').getTime() - Date.now() > 24 * 3600 * 1000;

  return (
    <div className="space-y-4">
      {bookings.map((b) => {
        const [label, cls] = statusOf(b);
        return (
          <div key={b.id} className="bg-white rounded-xl shadow-md overflow-hidden md:flex">
            <ImageWithFallback src={b.image} alt={b.title} className="w-full md:w-56 h-44 md:h-auto object-cover" />
            <div className="p-5 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-gray-900">{b.title}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{b.location}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${cls}`}>{label}</span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600 mb-4">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{formatDate(b.checkIn)} → {formatDate(b.checkOut)}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{b.guests} guests</span>
                <span>Ref: {b.confirmationNumber}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-blue-600 text-lg">{formatINR(b.pricing.total)} <span className="text-xs text-gray-500">paid via {b.payment.detail}</span></p>
                <div className="flex gap-2">
                  <button onClick={() => navigate(`/receipt/${encodeURIComponent(b.id)}`)} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2"><ReceiptIcon className="w-4 h-4" />Receipt</button>
                  {canCancel(b) && (
                    <button onClick={async () => { if (window.confirm('Cancel this booking? Refunds go to your original payment method.')) { try { await cancelBooking(b.id); } catch (e: any) { alert(e.message); } } }} className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm hover:bg-red-50">Cancel</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TravelledTab({ travelled, completed, visitedIds, navigate }: any) {
  const [pick, setPick] = useState('');
  const options = destinations.filter((d) => !travelled.some((t: any) => t.id === d.id));
  return (
    <div>
      <div className="bg-white rounded-xl shadow-md p-5 mb-6 flex flex-col sm:flex-row gap-3 sm:items-center">
        <p className="text-gray-700 flex-1">Been somewhere already? Add it to your travel history.</p>
        <select value={pick} onChange={(e) => setPick(e.target.value)} className="px-4 py-3 border rounded-lg">
          <option value="">Select a destination…</option>
          {options.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
        </select>
        <button disabled={!pick} onClick={() => { toggleVisited(+pick); setPick(''); }} className="px-5 py-3 bg-blue-600 text-white rounded-lg disabled:bg-gray-300">Add</button>
      </div>
      {!travelled.length ? (
        <Empty icon={Plane} title="No trips yet" text="Trips appear here automatically once your travel dates have passed — or add past trips above." cta="Plan a trip" onClick={() => navigate('/trips')} />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelled.map((d: any) => {
            const trip = completed.find((b: StoredBooking) => b.refId === d.id && b.kind === 'destination');
            return (
              <div key={d.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative h-44">
                  <ImageWithFallback src={d.image} alt={d.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1"><Check className="w-3 h-3" />Visited</span>
                </div>
                <div className="p-4">
                  <h3 className="text-gray-900">{d.title}</h3>
                  <p className="text-sm text-gray-500 mb-1">{d.location}</p>
                  <p className="text-xs text-gray-500 mb-3">{trip ? `Travelled ${formatDate(trip.checkIn)}` : 'Added by you'}</p>
                  <div className="flex gap-2">
                    <button onClick={() => navigate(`/destination/${d.id}`)} className="flex-1 py-2 border rounded-lg text-sm hover:bg-gray-50">Book again</button>
                    {visitedIds.includes(d.id) && <button onClick={() => toggleVisited(d.id)} className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">Remove</button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SavedTab({ saved, navigate }: any) {
  if (!saved.length) return <Empty icon={Heart} title="Nothing saved yet" text="Tap the heart on any destination to keep it here for later." cta="Browse destinations" onClick={() => navigate('/trips')} />;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {saved.map((d: any) => (
        <div key={d.id} className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer group" onClick={() => navigate(`/destination/${d.id}`)}>
          <div className="relative h-48 overflow-hidden">
            <ImageWithFallback src={d.image} alt={d.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <SaveButton id={d.id} className="absolute top-3 right-3" />
          </div>
          <div className="p-4">
            <h3 className="text-gray-900">{d.title}</h3>
            <p className="text-sm text-gray-500 flex items-center gap-1 mb-2"><MapPin className="w-3.5 h-3.5" />{d.location}</p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{d.rating}</span>
              <span className="text-blue-600">From {d.price}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReceiptsTab({ bookings, navigate }: { bookings: StoredBooking[]; navigate: any }) {
  if (!bookings.length) return <Empty icon={ReceiptIcon} title="No receipts yet" text="A receipt is created automatically after every successful payment." />;
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr><th className="p-4">Receipt</th><th className="p-4">Trip</th><th className="p-4">Paid on</th><th className="p-4">Method</th><th className="p-4 text-right">Amount</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-t">
                <td className="p-4">RCPT-{b.confirmationNumber.replace(/^CONF-/, '')}</td>
                <td className="p-4">{b.title}{b.status === 'cancelled' && <span className="ml-2 text-xs text-red-600">(cancelled)</span>}</td>
                <td className="p-4">{formatDate(b.payment.paidAt.slice(0, 10))}</td>
                <td className="p-4 capitalize">{b.payment.method}</td>
                <td className="p-4 text-right">{formatINR(b.pricing.total)}</td>
                <td className="p-4 text-right">
                  <button onClick={() => navigate(`/receipt/${encodeURIComponent(b.id)}`)} className="inline-flex items-center gap-1 text-blue-600 hover:underline"><Printer className="w-4 h-4" />View / Print</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SettingsTab() {
  const navigate = useNavigate();
  const user = getCurrentUser()!;
  const [info, setInfo] = useState({ name: user.name, phone: user.phone || '', city: user.city || '' });
  const [prefs, setPrefs] = useState<Settings>(getSettings());
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string; where: string } | null>(null);

  const Toggle = ({ on, onChange, label, sub }: any) => (
    <label className="flex items-center justify-between py-3 cursor-pointer">
      <div><p className="text-gray-900">{label}</p><p className="text-sm text-gray-500">{sub}</p></div>
      <button type="button" onClick={() => onChange(!on)} className={`w-12 h-7 rounded-full transition-colors relative ${on ? 'bg-blue-600' : 'bg-gray-300'}`} aria-pressed={on}>
        <span className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${on ? 'left-6' : 'left-1'}`} />
      </button>
    </label>
  );
  const Note = ({ where }: { where: string }) => msg && msg.where === where ? (
    <p className={`text-sm mt-3 ${msg.type === 'ok' ? 'text-green-600' : 'text-red-600'}`}>{msg.text}</p>
  ) : null;

  const savePersonal = (e: React.FormEvent) => { e.preventDefault(); updateUser({ name: info.name.trim(), phone: info.phone.trim(), city: info.city.trim() }); setMsg({ type: 'ok', text: 'Profile updated.', where: 'info' }); };
  const savePrefs = () => { saveSettings(prefs); setMsg({ type: 'ok', text: 'Preferences saved.', where: 'prefs' }); };
  const savePw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.next.length < 6) return setMsg({ type: 'err', text: 'New password must be at least 6 characters.', where: 'pw' });
    if (pw.next !== pw.confirm) return setMsg({ type: 'err', text: 'Passwords do not match.', where: 'pw' });
    try { await changePassword(pw.current, pw.next); setPw({ current: '', next: '', confirm: '' }); setMsg({ type: 'ok', text: 'Password changed.', where: 'pw' }); }
    catch (err: any) { setMsg({ type: 'err', text: err.message, where: 'pw' }); }
  };

  const Card = ({ icon: Icon, title, children }: any) => (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="flex items-center gap-2 mb-4 text-gray-900"><Icon className="w-5 h-5 text-blue-600" />{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card icon={UserIcon} title="Personal information">
        <form onSubmit={savePersonal} className="space-y-4">
          <div><label className="block text-sm text-gray-600 mb-1">Full name</label><input className={input} value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} required /></div>
          <div><label className="block text-sm text-gray-600 mb-1">Email</label><input className={`${input} bg-gray-100`} value={user.email} disabled /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Phone</label><input className={input} value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Home city</label><input className={input} value={info.city} onChange={(e) => setInfo({ ...info, city: e.target.value })} /></div>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save changes</button>
          <Note where="info" />
        </form>
      </Card>

      <Card icon={Bell} title="Notifications & interests">
        <div className="divide-y">
          <Toggle on={prefs.emailNotifications} onChange={(v: boolean) => setPrefs({ ...prefs, emailNotifications: v })} label="Booking emails" sub="Confirmations and receipts" />
          <Toggle on={prefs.smsNotifications} onChange={(v: boolean) => setPrefs({ ...prefs, smsNotifications: v })} label="SMS alerts" sub="Trip reminders on your phone" />
          <Toggle on={prefs.newsletter} onChange={(v: boolean) => setPrefs({ ...prefs, newsletter: v })} label="Deals newsletter" sub="Offers and new packages" />
        </div>
        <p className="text-sm text-gray-600 mt-4 mb-2">Travel interests</p>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => {
            const on = prefs.interests.includes(i);
            return <button type="button" key={i} onClick={() => setPrefs({ ...prefs, interests: on ? prefs.interests.filter((x) => x !== i) : [...prefs.interests, i] })} className={`px-4 py-2 rounded-full border text-sm ${on ? 'bg-blue-50 border-blue-600 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>{i}</button>;
          })}
        </div>
        <button onClick={savePrefs} className="mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save preferences</button>
        <Note where="prefs" />
      </Card>

      <Card icon={KeyRound} title="Change password">
        <form onSubmit={savePw} className="space-y-4">
          <input type="password" className={input} placeholder="Current password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} required />
          <input type="password" className={input} placeholder="New password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required />
          <input type="password" className={input} placeholder="Confirm new password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} required />
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Update password</button>
          <Note where="pw" />
        </form>
      </Card>

      <Card icon={SettingsIcon} title="Account">
        <div className="space-y-3">
          <button onClick={async () => { await logout(); navigate('/'); }} className="w-full flex items-center gap-2 px-4 py-3 border rounded-lg hover:bg-gray-50"><LogOut className="w-4 h-4" />Sign out</button>
          <button
            onClick={async () => { if (window.confirm('Delete your account? This cannot be undone.')) { await deleteAccount(); navigate('/'); } }}
            className="w-full flex items-center gap-2 px-4 py-3 border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
          ><Trash2 className="w-4 h-4" />Delete account</button>
        </div>
      </Card>
    </div>
  );
}
