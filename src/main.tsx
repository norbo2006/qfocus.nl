import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { meta, type Route } from './content/site';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Expertise } from './pages/Expertise';
import { Aanpak } from './pages/Aanpak';
import { Contact } from './pages/Contact';
import { Praktijkcases } from './pages/Praktijkcases';
import { Afas } from './pages/Afas';
import { OverOns } from './pages/OverOns';
import { Privacy } from './pages/Privacy';
import { NietGevonden } from './pages/NietGevonden';

const paginas: Record<Route, () => React.JSX.Element> = {
  '/': Home,
  '/expertise': Expertise,
  '/expertise/afas': Afas,
  '/expertise/praktijkcases': Praktijkcases,
  '/aanpak': Aanpak,
  '/over-ons': OverOns,
  '/contact': Contact,
  '/privacy': Privacy,
};

const pad = (window.location.pathname.replace(/\/+$/, '') || '/') as Route;
const route: Route | null = pad in paginas ? pad : null;
const Pagina = route ? paginas[route] : NietGevonden;
document.title = route ? meta[route].titel : 'Pagina niet gevonden | QFocus';

function App() {
  return (
    <>
      <a
        href="#inhoud"
        className="sr-only rounded-md bg-white px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        Naar de inhoud
      </a>
      <Header route={route ?? '/'} />
      <main id="inhoud" tabIndex={-1} className="outline-none">
        <Pagina />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
