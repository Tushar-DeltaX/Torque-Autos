import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ModelsPage } from './pages/ModelsPage';
import { ConfiguratorPage } from './pages/ConfiguratorPage';
import { TelemetryPage } from './pages/TelemetryPage';
import { ServicesPage } from './pages/ServicesPage';
import { ShowroomsPage } from './pages/ShowroomsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/models" element={<ModelsPage />} />
          <Route path="/configurator" element={<ConfiguratorPage />} />
          <Route path="/telemetry" element={<TelemetryPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/showrooms" element={<ShowroomsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
