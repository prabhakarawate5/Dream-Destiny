import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock, Loader2 } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { loginUser, logout, LOCAL_OWNER } from '../../store/userStore';
import { isCloud } from '../../lib/supabase';

export default function OwnerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(isCloud ? '' : LOCAL_OWNER.email);
  const [password, setPassword] = useState(isCloud ? '' : LOCAL_OWNER.password);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const u = await loginUser(email, password);
      if (u.role !== 'owner') { await logout(); throw new Error('This account does not have owner access.'); }
      navigate('/owner', { replace: true });
    } catch (err: any) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-6">
          <Logo className="w-14 h-14 mb-3" />
          <h2 className="text-slate-900">Owner Sign In</h2>
          <p className="text-slate-500 text-sm">TravelExplore management panel</p>
        </div>
        {!isCloud && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-lg p-3 mb-4">
            <strong>Demo mode.</strong> Credentials are pre-filled. Connect Supabase (see SETUP.md) for real, secure owner accounts.
          </div>
        )}
        <form onSubmit={submit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <input type="email" required placeholder="Owner email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button disabled={busy} className="w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400 flex items-center justify-center gap-2">
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-4 h-4" />} Sign in
          </button>
        </form>
        <button onClick={() => navigate('/')} className="mt-6 w-full text-center text-sm text-slate-500 hover:underline">← Back to customer website</button>
      </div>
    </div>
  );
}
