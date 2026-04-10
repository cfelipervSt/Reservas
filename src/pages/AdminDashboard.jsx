import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import PrivateRoute from '../components/PrivateRoute';

export default function AdminDashboard() {
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [totalReservas, setTotalReservas] = useState(0);
  const [totalRecursos, setTotalRecursos] = useState(0);

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    const usuariosSnap = await getDocs(collection(db, 'usuarios'));
    const reservasSnap = await getDocs(collection(db, 'reservas'));
    const recursosSnap = await getDocs(collection(db, 'recursos'));
    
    setTotalUsuarios(usuariosSnap.size);
    setTotalReservas(reservasSnap.size);
    setTotalRecursos(recursosSnap.size);
  };

  return (
    <PrivateRoute adminOnly={true}>
      <div>
        <h1 className="text-2xl font-bold mb-6">Panel de Administración</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-100 p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold mb-2">Total Usuarios</h3>
            <p className="text-3xl font-bold text-red-600">{totalUsuarios}</p>
          </div>
          
          <div className="bg-yellow-100 p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold mb-2">Total Reservas</h3>
            <p className="text-3xl font-bold text-yellow-600">{totalReservas}</p>
          </div>
          
          <div className="bg-green-100 p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold mb-2">Total Recursos</h3>
            <p className="text-3xl font-bold text-green-600">{totalRecursos}</p>
          </div>
        </div>
      </div>
    </PrivateRoute>
  );
}