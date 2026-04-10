// src/pages/NuevaReserva.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import PrivateRoute from '../components/PrivateRoute';

export default function NuevaReserva() {
  const [recursos, setRecursos] = useState([]);
  const [recursoId, setRecursoId] = useState('');
  const [fecha, setFecha] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth(); // <-- asegurar que user existe
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    cargarRecursos();
    const recursoParam = searchParams.get('recursoId');
    if (recursoParam) setRecursoId(recursoParam);
  }, []);

  const cargarRecursos = async () => {
    const querySnapshot = await getDocs(collection(db, 'recursos'));
    const recursosData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setRecursos(recursosData);
  };

  const verificarDisponibilidad = async () => {
    const q = query(
      collection(db, 'reservas'),
      where('recursoId', '==', recursoId),
      where('fecha', '==', fecha),
      where('estado', '==', 'activa')
    );
    const querySnapshot = await getDocs(q);
    for (const doc of querySnapshot.docs) {
      const reserva = doc.data();
      if (
        (horaInicio >= reserva.horaInicio && horaInicio < reserva.horaFin) ||
        (horaFin > reserva.horaInicio && horaFin <= reserva.horaFin) ||
        (horaInicio <= reserva.horaInicio && horaFin >= reserva.horaFin)
      ) {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Verificar que el usuario esté autenticado
    if (!user) {
      setError('Debes iniciar sesión para hacer una reserva');
      return;
    }

    if (horaInicio >= horaFin) {
      setError('La hora de fin debe ser mayor a la hora de inicio');
      return;
    }
    
    setLoading(true);
    try {
      const disponible = await verificarDisponibilidad();
      if (!disponible) {
        setError('El recurso no está disponible en ese horario');
        setLoading(false);
        return;
      }
      
      await addDoc(collection(db, 'reservas'), {
        recursoId,
        usuarioId: user.uid, // ahora sí existe
        fecha,
        horaInicio,
        horaFin,
        estado: 'activa',
        createdAt: new Date().toISOString()
      });
      
      navigate('/reservas');
    } catch (err) {
      console.error('Error al crear reserva:', err);
      setError('Error al guardar la reserva: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PrivateRoute>
      <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-6">Nueva Reserva</h1>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Recurso</label>
            <select
              value={recursoId}
              onChange={(e) => setRecursoId(e.target.value)}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Selecciona un recurso</option>
              {recursos.map((recurso) => (
                <option key={recurso.id} value={recurso.id}>
                  {recurso.nombre} (Capacidad: {recurso.capacidad})
                </option>
              ))}
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Hora Inicio</label>
            <input
              type="time"
              value={horaInicio}
              onChange={(e) => setHoraInicio(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Hora Fin</label>
            <input
              type="time"
              value={horaFin}
              onChange={(e) => setHoraFin(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Creando...' : 'Crear Reserva'}
          </button>
        </form>
      </div>
    </PrivateRoute>
  );
}