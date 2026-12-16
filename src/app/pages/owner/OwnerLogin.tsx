import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock, Loader2, ShieldAlert } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { loginUser, logout } from '../../store/userStore';
import { isCloud } from '../../lib/supabase';

export default function OwnerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCloud) return;
    setError('');
    setBusy(true);
    try {
      const u = await loginUser(email, password);
      if (u.role !== 'owner') { await logout(); throw new Error('This account does not have owner access.'); }
      navigate('/owner', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed. Please try again.');
    } finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-6">
          <Logo className="w-14 h-14 mb-3" />
          <h2 className="text-slate-900">Admin Sign In</h2>
          <p className="text-slate-500 text-sm">TravelExplore management panel</p>
        </div>
        {!isCloud && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm rounded-lg p-4 mb-4">
            <ShieldAlert className="w-5 h-5 mb-2" />
            <strong className="block mb-1">Secure admin login is unavailable in demo mode.</strong>
            <p>Connect Supabase and promote your account to owner using the instructions in SETUP.md. Local browser accounts cannot access the admin dashboard.</p>
          </div>
        )}
        {isCloud && <form onSubmit={submit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <input type="email" required autoComplete="username" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button disabled={busy} className="w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400 flex items-center justify-center gap-2">
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-4 h-4" />} Sign in
          </button>
        </form>}
        <button onClick={() => navigate('/')} className="mt-6 w-full text-center text-sm text-slate-500 hover:underline">← Back to customer website</button>
      </div>
    </div>
  );
}
