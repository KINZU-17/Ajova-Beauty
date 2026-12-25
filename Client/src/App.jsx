import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import { AdminPage } from "./pages/AdminPage.jsx";
import { BookingPage } from "./pages/BookingPage.jsx";

function LegacyHashRedirect() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#admin") navigate("/admin", { replace: true });
  }, [location.hash, navigate]);

  return null;
}

function SectionRedirect({ section }) {
  return <Navigate to={`/#${section}`} replace />;
}

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 text-center text-ink">
      <div>
        <p className="text-xs tracking-[0.18em] text-amethyst uppercase">404</p>
        <h1 className="mt-3 font-display text-5xl">This door is not here.</h1>
        <a className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm text-pearl" href="/">
          Return home
        </a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <>
      <LegacyHashRedirect />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/booking" element={<Navigate to="/book" replace />} />
        <Route path="/services" element={<SectionRedirect section="services" />} />
        <Route path="/lookbook" element={<SectionRedirect section="lookbook" />} />
        <Route path="/visit" element={<SectionRedirect section="visit" />} />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
