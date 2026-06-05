import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ContentHeader from './components/ContentHeader';
import Home from './pages/Home';
import SectionIndex from './pages/SectionIndex';
import GenericPage from './pages/GenericPage';
import LogoPage from './pages/LogoPage';
import { ActiveSectionProvider } from './hooks/useActiveSectionContext';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <ActiveSectionProvider>
        <Sidebar />
        <div className="main-content">
          <ContentHeader />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design-at-leland" element={<SectionIndex />} />
            <Route path="/design-at-leland/*" element={<GenericPage />} />
            <Route path="/foundations" element={<SectionIndex />} />
            <Route path="/foundations/*" element={<GenericPage />} />
            <Route path="/components" element={<SectionIndex />} />
            <Route path="/components/*" element={<GenericPage />} />
            <Route path="/patterns" element={<SectionIndex />} />
            <Route path="/patterns/*" element={<GenericPage />} />
            <Route path="/resources" element={<SectionIndex />} />
            <Route path="/resources/logo" element={<LogoPage />} />
            <Route path="/resources/*" element={<GenericPage />} />
          </Routes>
        </div>
      </ActiveSectionProvider>
    </BrowserRouter>
  );
}
