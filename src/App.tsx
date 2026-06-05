import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ContentHeader from './components/ContentHeader';
import Home from './pages/Home';
import SectionIndex from './pages/SectionIndex';
import GenericPage from './pages/GenericPage';
import Logo from './pages/foundations/Logo';
import Color from './pages/foundations/Color';
import CoreColors from './pages/foundations/CoreColors';
import SecondaryColors from './pages/foundations/SecondaryColors';
import Typography from './pages/foundations/Typography';
import Spacing from './pages/foundations/Spacing';
import Radius from './pages/foundations/Radius';
import Shadows from './pages/foundations/Shadows';
import './App.css';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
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
          <Route path="/foundations/color/core-colors" element={<CoreColors />} />
          <Route path="/foundations/color/secondary-colors" element={<SecondaryColors />} />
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
    </BrowserRouter>
  );
}
