import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-xl max-w-2xl">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Bienvenido
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Sistema de Reservas de Espacios y Recursos
        </p>
        {!user ? (
          <div className="space-x-4">
            <Link to="/register" className="btn-primary inline-block">Registrarse</Link>
            <Link to="/login" className="btn-secondary inline-block">Iniciar Sesión</Link>
          </div>
        ) : (
          <Link to="/reservas/nueva" className="btn-success inline-block">
            Hacer una Reserva
          </Link>
        )}
      </div>
    </div>
  );
}