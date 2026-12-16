import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import type { ReactNode } from "react";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import CategoryDetail from "./pages/CategoryDetail";
import Trips from "./pages/Trips";
import Experiences from "./pages/Experiences";
import Deals from "./pages/Deals";
import ClaimDeal from "./pages/ClaimDeal";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import CityPage from "./pages/category/CityPage";
import BeachPage from "./pages/category/BeachPage";
import MountainPage from "./pages/category/MountainPage";
import AdventurePage from "./pages/category/AdventurePage";
import CruisePage from "./pages/category/CruisePage";
import FlexibleDates from "./pages/features/FlexibleDates";
import SmallGroups from "./pages/features/SmallGroups";
import ExpertGuides from "./pages/features/ExpertGuides";
import BestValue from "./pages/features/BestValue";
import DestinationDetail from "./pages/DestinationDetail";
import GalleryAdmin from "./pages/GalleryAdmin";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import Receipt from "./pages/Receipt";
import { useEffect } from "react";
import { getCurrentUser, initAuth, useAuthReady } from "./store/userStore";
import OwnerLogin from "./pages/owner/OwnerLogin";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import OwnerDestinations from "./pages/owner/OwnerDestinations";
import OwnerDestinationDetail from "./pages/owner/OwnerDestinationDetail";
import OwnerBookings from "./pages/owner/OwnerBookings";
import { useLocation } from "react-router";
import { isCloud } from "./lib/supabase";
import { Loader2 } from "lucide-react";

function RequireOwner({ children }: { children: ReactNode }) {
  const ready = useAuthReady();
  const user = getCurrentUser();

  if (!isCloud) return <Navigate to="/owner/login" replace />;
  if (!ready) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-slate-500" /></div>;
  }
  if (!user || user.role !== "owner") return <Navigate to="/owner/login" replace />;
  return children;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => { initAuth(); }, []);
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category-detail" element={<CategoryDetail />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/claim-deal" element={<ClaimDeal />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/category/city" element={<CityPage />} />
        <Route path="/category/beach" element={<BeachPage />} />
        <Route path="/category/mountain" element={<MountainPage />} />
        <Route path="/category/adventure" element={<AdventurePage />} />
        <Route path="/category/cruise" element={<CruisePage />} />
        <Route path="/features/flexible-dates" element={<FlexibleDates />} />
        <Route path="/features/small-groups" element={<SmallGroups />} />
        <Route path="/features/expert-guides" element={<ExpertGuides />} />
        <Route path="/features/best-value" element={<BestValue />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/receipt/:id" element={<Receipt />} />
        <Route path="/owner/login" element={<OwnerLogin />} />
        <Route path="/owner" element={<RequireOwner><OwnerDashboard /></RequireOwner>} />
        <Route path="/owner/destinations" element={<RequireOwner><OwnerDestinations /></RequireOwner>} />
        <Route path="/owner/destinations/:id" element={<RequireOwner><OwnerDestinationDetail /></RequireOwner>} />
        <Route path="/owner/bookings" element={<RequireOwner><OwnerBookings /></RequireOwner>} />
        <Route path="/gallery-admin" element={<RequireOwner><GalleryAdmin /></RequireOwner>} />
      </Routes>
    </Router>
  );
}