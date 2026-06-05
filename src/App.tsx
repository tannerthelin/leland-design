import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ContentHeader from './components/ContentHeader';
import { ActiveSectionProvider } from './components/ActiveSectionContext';
import Home from './pages/Home';
import SectionIndex from './pages/SectionIndex';
import GenericPage from './pages/GenericPage';
import Logo from './pages/foundations/Logo';
import Color from './pages/foundations/Color';
import Typography from './pages/foundations/Typography';
import Spacing from './pages/foundations/Spacing';
import Radius from './pages/foundations/Radius';
import Shadows from './pages/foundations/Shadows';
import './App.css';

/**
 * The color sub-pages are now sections of a single /foundations/color page.
 * Old child URLs (and the section-index cards) redirect to the matching anchor.
 */
function ColorSectionRedirect() {
  const rest = useParams()['*'] ?? '';
  const slug = rest.split('/').filter(Boolean).pop() ?? '';
  return <Navigate to={`/foundations/color${slug ? `#${slug}` : ''}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ActiveSectionProvider>
        <Sidebar />
        <div className="main-content">
          <ContentHeader />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design-at-leland" element={<SectionIndex />} />
            <Route path="/design-at-leland/*" element={<GenericPage />} />
            <Route path="/foundations" element={<SectionIndex />} />
            <Route path="/foundations/logo" element={<Logo />} />
            <Route path="/foundations/color" element={<Color />} />
            <Route path="/foundations/color/*" element={<ColorSectionRedirect />} />
            <Route path="/foundations/typography" element={<Typography />} />
            <Route path="/foundations/spacing" element={<Spacing />} />
            <Route path="/foundations/radius" element={<Radius />} />
            <Route path="/foundations/shadows" element={<Shadows />} />
            <Route path="/foundations/*" element={<GenericPage />} />
            <Route path="/components" element={<SectionIndex />} />
            <Route path="/components/*" element={<GenericPage />} />
            <Route path="/patterns" element={<SectionIndex />} />
            <Route path="/patterns/*" element={<GenericPage />} />
            <Route path="/resources" element={<SectionIndex />} />
            <Route path="/resources/*" element={<GenericPage />} />
          </Routes>
        </div>
      </ActiveSectionProvider>
    </BrowserRouter>
  );
}
