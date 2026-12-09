import { Heart } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';
import { getCurrentUser, isSaved, toggleSaved, useStoreVersion } from '../store/userStore';

export function SaveButton({ id, className = '', label = false }: { id: number; className?: string; label?: boolean }) {
  useStoreVersion();
  const navigate = useNavigate();
  const loc = useLocation();
  const saved = getCurrentUser() ? isSaved(id) : false;

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!getCurrentUser()) {
      navigate('/signin', { state: { from: loc.pathname + loc.search } });
      return;
    }
    toggleSaved(id);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={saved ? 'Remove from saved' : 'Save destination'}
      className={`flex items-center gap-2 rounded-full bg-white/95 shadow-md hover:scale-110 transition-transform ${label ? 'px-4 py-2' : 'p-2.5'} ${className}`}
    >
      <Heart className={`w-5 h-5 ${saved ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
      {label && <span className="text-sm text-gray-700">{saved ? 'Saved' : 'Save'}</span>}
    </button>
  );
}
