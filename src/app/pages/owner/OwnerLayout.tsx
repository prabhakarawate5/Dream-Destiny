import { ReactNode, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { LayoutDashboard, MapPinned, Ticket, ExternalLink, LogOut, Loader2, ShieldAlert } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { getCurrentUser, logout, useAuthReady } from '../../store/userStore';
import { isCloud } from '../../lib/supabase';

const nav = [
  { to: '/owner', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/owner/destinations', label: 'Destinations & Slots', icon: MapPinned },
  { to: '/owner/bookings', label: 'Bookings', icon: Ticket },
];

export function OwnerLayout({ children, title, subtitle, actions }: { children: ReactNode; title: string; subtitle?: string; actions?: ReactNode }) {
  const ready = useAuthReady();
  const user = getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => { if (ready && !user) navigate('/owner/login', { replace: true }); }, [ready, user, navigate]);

  if (!ready || !user) return <div className="min-h-screen bg-slate-100 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-slate-500" /></div>;

  if (user.role !== 'owner') {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow p-8 max-w-md text-center">
          <ShieldAlert className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h2 className="mb-2">Owner access only</h2>
          <p className="text-gray-600 mb-6">You are signed in as <strong>{user.email}</strong>, which is a customer account.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/')} className="px-5 py-2.5 border rounded-lg">Go to website</button>
            <button onClick={async () => { await logout(); navigate('/owner/login'); }} className="px-5 py-2.5 bg-slate-800 text-white rounded-lg">Sign in as owner</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="md:w-64 bg-slate-900 text-slate-200 md:min-h-screen md:sticky md:top-0 md:h-screen flex md:flex-col">
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-slate-800">
          <Logo className="w-9 h-9" />
          <div><p className="text-white leading-tight">TravelExplore</p><p className="text-xs text-slate-400">Owner panel</p></div>
        </div>
        <nav className="flex md:flex-col gap-1 p-3 overflow-x-auto flex-1">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg whitespace-nowrap transition-colors ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}>
              <n.icon className="w-5 h-5" />{n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block p-4 border-t border-slate-800 space-y-2 text-sm">
          <p className="text-slate-400 truncate">{user.email}</p>
          {!isCloud && <p className="text-amber-400 text-xs">Demo mode – data is stored in this browser only.</p>}
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white"><ExternalLink className="w-4 h-4" />View customer website</button>
          <button onClick={async () => { await logout(); navigate('/owner/login'); }} className="flex items-center gap-2 text-slate-300 hover:text-white"><LogOut className="w-4 h-4" />Sign out</button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="bg-white border-b px-6 md:px-10 py-6 flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-slate-900">{title}</h1>{subtitle && <p className="text-slate-500 text-sm mt-1">{subtitle}</p>}</div>
          {actions}
        </header>
        <div className="p-6 md:p-10">{children}</div>
        <div className="md:hidden p-4 flex gap-4 text-sm border-t bg-white">
          <button onClick={() => navigate('/')} className="text-blue-600">Customer site</button>
          <button onClick={async () => { await logout(); navigate('/owner/login'); }} className="text-red-600">Sign out</button>
        </div>
      </main>
    </div>
  );
}

export const slotBadge: Record<string, string> = {
  open: 'bg-green-100 text-green-700',
  filling: 'bg-amber-100 text-amber-700',
  full: 'bg-red-100 text-red-700',
  closed: 'bg-slate-200 text-slate-600',
  past: 'bg-slate-100 text-slate-500',
};
export const slotLabel: Record<string, string> = { open: 'Open', filling: 'Filling fast', full: 'FULL', closed: 'Closed', past: 'Past' };
