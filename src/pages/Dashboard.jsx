import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import PrivateRoute from '../components/PrivateRoute';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalReservas: 0, reservasActivas: 0, totalRecursos: 0 });
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      cargarEstadisticas();
    }
  }, [user]);

  const cargarEstadisticas = async () => {
    if (!user) return; // seguridad extra
    const misReservasQuery = query(collection(db, 'reservas'), where('usuarioId', '==', user.uid));
    const misReservasSnap = await getDocs(misReservasQuery);
    const activasQuery = query(collection(db, 'reservas'), where('usuarioId', '==', user.uid), where('estado', '==', 'activa'));
    const activasSnap = await getDocs(activasQuery);
    const recursosSnap = await getDocs(collection(db, 'recursos'));
    setStats({
      totalReservas: misReservasSnap.size,
      reservasActivas: activasSnap.size,
      totalRecursos: recursosSnap.size
    });
  };

  return (
    <PrivateRoute>
      <div className="py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Mi Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-xl shadow-lg p-6 transform transition hover:scale-105">           
            <h3 className="text-lg font-semibold">Total Reservas</h3>
            <p className="text-3xl font-bold">{stats.totalReservas}</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-green-600 text-white rounded-xl shadow-lg p-6 transform transition hover:scale-105">            
            <h3 className="text-lg font-semibold">Reservas Activas</h3>
            <p className="text-3xl font-bold">{stats.reservasActivas}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-xl shadow-lg p-6 transform transition hover:scale-105">
            <h3 className="text-lg font-semibold">Recursos Totales</h3>
            <p className="text-3xl font-bold">{stats.totalRecursos}</p>
          </div>
        </div>
      </div>
    </PrivateRoute>
  );
}