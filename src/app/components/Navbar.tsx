import { Menu, X, User, LogOut, Heart, Ticket, Settings, Plane } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Logo } from "./Logo";
import { getCurrentUser, logout, useStoreVersion } from "../store/userStore";
import { LayoutDashboard } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/categories" },
  { label: "Trips", to: "/trips" },
  { label: "Experiences", to: "/experiences" },
  { label: "Deals", to: "/deals" },
];

export function Navbar() {
  useStoreVersion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const user = getCurrentUser();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setProfileOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const go = (to: string) => { navigate(to); setIsMenuOpen(false); setProfileOpen(false); };
  const initials = user?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "U";
  const signOut = async () => { await logout(); go("/"); };

  const menuItems = [
    ...(user?.role === 'owner' ? [{ icon: LayoutDashboard, label: 'Admin Dashboard', to: '/owner' }] : []),
    { icon: User, label: "My Profile", to: "/profile" },
    { icon: Ticket, label: "My Bookings", to: "/profile?tab=bookings" },
    { icon: Heart, label: "Saved Destinations", to: "/profile?tab=saved" },
    { icon: Plane, label: "Travelled Places", to: "/profile?tab=travelled" },
    { icon: Settings, label: "Settings", to: "/profile?tab=settings" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => go("/")}>
            <Logo className="w-10 h-10" />
            <span className="text-blue-600">TravelExplore</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button key={l.to} onClick={() => go(l.to)} className="text-gray-700 hover:text-blue-600 transition-colors">{l.label}</button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4" ref={ref}>
            {user ? (
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-gray-100 transition-colors">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-sm">{initials}</span>
                  <span className="text-gray-700 max-w-[120px] truncate">{user.name.split(" ")[0]}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border py-2">
                    <div className="px-4 py-3 border-b">
                      <p className="text-gray-900 truncate">{user.name}</p>
                      <p className="text-sm text-gray-500 truncate">{user.email}</p>
                    </div>
                    {menuItems.map((m) => (
                      <button key={m.to} onClick={() => go(m.to)} className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 text-left">
                        <m.icon className="w-4 h-4" /> {m.label}
                      </button>
                    ))}
                    <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 text-left border-t mt-1">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => go("/signin")} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2">
                <User className="w-5 h-5" /> Sign In
              </button>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
            {isMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <button key={l.to} onClick={() => go(l.to)} className="text-gray-700 hover:text-blue-600 transition-colors text-left">{l.label}</button>
              ))}
              {user ? (
                <>
                  <div className="border-t pt-4 flex flex-col gap-3">
                    <p className="text-sm text-gray-500">Signed in as {user.name}</p>
                    {menuItems.map((m) => (
                      <button key={m.to} onClick={() => go(m.to)} className="flex items-center gap-3 text-gray-700 text-left"><m.icon className="w-4 h-4" /> {m.label}</button>
                    ))}
                    <button onClick={signOut} className="flex items-center gap-3 text-red-600 text-left"><LogOut className="w-4 h-4" /> Sign out</button>
                  </div>
                </>
              ) : (
                <button onClick={() => go("/signin")} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 w-fit">
                  <User className="w-5 h-5" /> Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
