import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CampaignPage } from './pages/CampaignPage';
import { HubPage } from './pages/HubPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HubPage />} />
        <Route path="/:slug" element={<CampaignPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
