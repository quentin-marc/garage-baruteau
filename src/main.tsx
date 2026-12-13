import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { SnackbarProvider } from 'notistack';
import { ROUTES } from './constants/navigation';
import Layout from './components/layout/Layout';
import Accueil from './pages/accueil/Accueil';
import Chronotachygraphe from './pages/chronotachygraphe/Chronotachygraphe';
import PageContact from './pages/contact/PageContact';
import Garage from './pages/garage/Garage';
import NonTrouve from './pages/nonTrouve/NonTrouve';
import QuiSommesNous from './pages/quiSommesNous/QuiSommesNous';
import './global.css';

const racine = document.getElementById('root');
if (racine === null) {
  throw new Error('Élément #root introuvable dans index.html');
}

createRoot(racine).render(
  <StrictMode>
    <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      {/* basename suit l'option « base » de Vite (sous-dossier sur GitHub Pages). */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.accueil} element={<Accueil />} />
            <Route path={ROUTES.garage} element={<Garage />} />
            <Route path={ROUTES.chronotachygraphe} element={<Chronotachygraphe />} />
            <Route path={ROUTES.quiSommesNous} element={<QuiSommesNous />} />
            <Route path={ROUTES.contact} element={<PageContact />} />
            <Route path="*" element={<NonTrouve />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  </StrictMode>,
);
