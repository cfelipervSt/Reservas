// src/pages/Reservas.jsx
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import PrivateRoute from '../components/PrivateRoute';

export default function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [recursos, setRecursos] = useState({});
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      cargarReservas();
      cargarRecursos();
    }
  }, [user]);

  const cargarRecursos = async () => {
    const querySnapshot = await getDocs(collection(db, 'recursos'));
    const recursosMap = {};
    querySnapshot.docs.forEach(doc => {
      recursosMap[doc.id] = doc.data();
    });
    setRecursos(recursosMap);
  };

  const cargarReservas = async () => {
    if (!user) return;
    const q = query(collection(db, 'reservas'), where('usuarioId', '==', user.uid));
    const querySnapshot = await getDocs(q);
    const reservasData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setReservas(reservasData);
  };

  const cancelarReserva = async (id) => {
    if (confirm('¿Cancelar esta reserva?')) {
      await updateDoc(doc(db, 'reservas', id), {
        estado: 'cancelada'
      });
      cargarReservas();
    }
  };

  return (
    <PrivateRoute>
      <div>
        <h1 className="text-2xl font-bold mb-6">Mis Reservas</h1>
        
        {reservas.length === 0 ? (
          <p className="text-gray-500">No tienes reservas activas</p>
        ) : (
          <div className="space-y-4">
            {reservas.map((reserva) => (
              <div key={reserva.id} className="border rounded p-4 shadow">
                <h3 className="text-xl font-semibold mb-2">
                  {recursos[reserva.recursoId]?.nombre || 'Recurso no disponible'}
                </h3>
                <p className="text-gray-600">Fecha: {reserva.fecha}</p>
                <p className="text-gray-600">Hora: {reserva.horaInicio} - {reserva.horaFin}</p>
                <p className={`mt-2 font-semibold ${
                  reserva.estado === 'activa' ? 'text-green-600' : 'text-red-600'
                }`}>
                  Estado: {reserva.estado}
                </p>
                {reserva.estado === 'activa' && (
                  <button
                    onClick={() => cancelarReserva(reserva.id)}
                    className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Cancelar Reserva
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </PrivateRoute>
  );
}