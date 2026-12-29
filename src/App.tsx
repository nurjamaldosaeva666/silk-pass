import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import { useApp } from './context/AppState';
import Atlas from './pages/Atlas';
import Home from './pages/Home';
import Journey from './pages/Journey';
import NotFound from './pages/NotFound';
import PlacePage from './pages/PlacePage';
import ServicesPage from './pages/ServicesPage';

export default function App() {
  const { t } = useApp();
  const { pathname } = useLocation();

  // Braces matter: newer browsers return a Promise from scrollTo, which React would treat as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/atlas" element={<Atlas />} />
          <Route path="/place/:slug" element={<PlacePage />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="wrap">
          <p className="logo">Silk<span>·</span>Road</p>
          <p>{t.footer}</p>
          <p className="meta">{t.footerPhotos}</p>
        </div>
      </footer>
    </>
  );
}
