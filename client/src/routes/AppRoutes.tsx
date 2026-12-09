import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import ScrollToTop from "../components/common/ScrollToTop";
import Home from "../pages/Home/Home";
import { AuthProvider } from "../context/AuthContext";

const Explore = lazy(() => import("../pages/Explore/Explore"));
const ContinentPage = lazy(() => import("../pages/Continent/ContinentPage"));
const CountryPage = lazy(() => import("../pages/Country/CountryPage"));
const DestinationPage = lazy(() => import("../pages/Destination/DestinationPage"));
const BookingPage = lazy(() => import("../pages/Booking/BookingPage"));
const ProfilePage = lazy(() => import("../pages/Profile/ProfilePage"));
const AboutPage = lazy(() => import("../pages/About/AboutPage"));
const JournalPage = lazy(() => import("../pages/Journal/JournalPage"));
const PrivacyPage = lazy(() => import("../pages/Legal/PrivacyPage"));

const PageFallback = () => (
  <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#C4A47C] border-t-transparent" />
      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8C827A]">
        Loading Atlas
      </span>
    </div>
  </div>
);

const AppRoutes = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/continent/:continentId" element={<ContinentPage />} />
              <Route path="/country/:countryId" element={<CountryPage />} />
              <Route path="/destination/:destinationId" element={<DestinationPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default AppRoutes;
