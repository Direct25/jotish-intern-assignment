import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import List from './pages/List';
import Details from './pages/Details';
import PhotoResult from './pages/PhotoResult';
import ChartPage from './pages/ChartPage';
import MapPage from './pages/MapPage';

export default function App() {
  return (
    <Router>
      <Toaster 
        position="top-center" 
        toastOptions={{
          duration: 3000,
          style: {
            padding: '16px 24px',
            borderRadius: '9999px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
            fontSize: '15px',
            fontWeight: '500',
          },
          success: { style: { background: '#10B981', color: '#fff' } },
          error: { style: { background: '#EF4444', color: '#fff' } },
        }}
      />
      
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/list" element={<List />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/photo-result" element={<PhotoResult />} />
        <Route path="/chart" element={<ChartPage />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </Router>
  );
}