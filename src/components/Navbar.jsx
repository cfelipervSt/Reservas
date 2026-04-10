import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, userRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Reserva de Espacios
        </Link>
        <div className="space-x-3">
          {user ? (
            <>
              <Link to="/recursos" className="text-gray-700 hover:text-blue-600 transition">Recursos</Link>
              <Link to="/reservas" className="text-gray-700 hover:text-blue-600 transition">Mis Reservas</Link>
              <Link to="/reservas/nueva" className="text-gray-700 hover:text-blue-600 transition">Nueva Reserva</Link>
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition">Dashboard</Link>
              {userRole === 'admin' && (
                <Link to="/admin" className="text-yellow-600 hover:text-yellow-700 font-semibold transition">Admin</Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600 transition">Login</Link>
              <Link to="/register" className="text-gray-700 hover:text-blue-600 transition">Registro</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}