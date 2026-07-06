import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import GestionAreas from './pages/admin/GestionAreas';
import GestionTrabajadores from './pages/admin/GestionTrabajadores';
import ResponsableDashboard from './pages/responsable/ResponsableDashboard';
import ProgramarCampana from './pages/responsable/ProgramarCampana';
import CheckIn from './pages/responsable/CheckIn';
import ReportesAnaliticos from './pages/responsable/ReportesAnaliticos';
import TrabajadorDashboard from './pages/trabajador/TrabajadorDashboard';
import MisCitas from './pages/trabajador/MisCitas';
import CentroDescargas from './pages/trabajador/CentroDescargas';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    console.log('User from localStorage:', savedUser);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    console.log('Logging in with data:', userData);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  console.log('Current user state:', user);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:role" element={<Login onLogin={handleLogin} />} />
        <Route 
          path="/admin/*" 
          element={user?.trabajador?.rol === 'Admin' || user?.rol === 'Admin' ? <AdminDashboard onLogout={handleLogout} /> : <Navigate to="/" />} 
        >
          <Route path="areas" element={<GestionAreas />} />
          <Route path="trabajadores" element={<GestionTrabajadores />} />
        </Route>
        <Route 
          path="/responsable/*" 
          element={user?.trabajador?.rol === 'Responsable' || user?.rol === 'Responsable' ? <ResponsableDashboard onLogout={handleLogout} /> : <Navigate to="/" />} 
        >
          <Route path="campanas" element={<ProgramarCampana />} />
          <Route path="check-in" element={<CheckIn />} />
          <Route path="reportes" element={<ReportesAnaliticos />} />
        </Route>
        <Route 
          path="/trabajador/*" 
          element={user?.trabajador?.rol === 'Trabajador' || user?.rol === 'Trabajador' ? <TrabajadorDashboard onLogout={handleLogout} /> : <Navigate to="/" />} 
        >
          <Route path="citas" element={<MisCitas />} />
          <Route path="descargas" element={<CentroDescargas />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
