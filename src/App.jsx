import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Recursos from './pages/Recursos';
import NuevoRecurso from './pages/NuevoRecurso';
import EditarRecurso from './pages/EditarRecurso';
import Reservas from './pages/Reservas';
import NuevaReserva from './pages/NuevaReserva';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/recursos/nuevo" element={<NuevoRecurso />} />
            <Route path="/recursos/editar/:id" element={<EditarRecurso />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/reservas/nueva" element={<NuevaReserva />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;