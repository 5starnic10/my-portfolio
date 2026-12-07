import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import QuickView from './pages/QuickView';
import CaseStudy from './pages/CaseStudy';

function App() {
  return (
    <Routes>
      <Route path="/quick" element={<QuickView />} />
      <Route path="/case-study/:id" element={<CaseStudy />} />
      <Route path="*" element={<Layout />} />
    </Routes>
  );
}

export default App;
