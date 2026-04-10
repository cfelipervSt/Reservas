import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute';
import { useAuth } from '../context/AuthContext';

export default function Recursos() {
  const [recursos, setRecursos] = useState([]);
  const { userRole } = useAuth();

  useEffect(() => {
    cargarRecursos();
  }, []);

  const cargarRecursos = async () => {
    const querySnapshot = await getDocs(collection(db, 'recursos'));
    const recursosData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setRecursos(recursosData);
  };

  const eliminarRecurso = async (id) => {
    if (confirm('¿Estás seguro de eliminar este recurso?')) {
      await deleteDoc(doc(db, 'recursos', id));
      cargarRecursos();
    }
  };

  return (
    <PrivateRoute>
      <div className="py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Recursos Disponibles</h1>
          {userRole === 'admin' && (
            <Link to="/recursos/nuevo" className="btn-success">
              + Nuevo Recurso
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recursos.map((recurso) => (
            <div key={recurso.id} className="card">
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{recurso.nombre}</h3>
                <p className="text-gray-600 mb-3">{recurso.descripcion}</p>
                <p className="text-sm text-gray-500 mb-4">Capacidad: {recurso.capacidad} personas</p>
                <div className="flex space-x-2">
                  <Link to={`/reservas/nueva?recursoId=${recurso.id}`} className="btn-primary text-sm py-1 px-3">
                    Reservar
                  </Link>
                  {userRole === 'admin' && (
                    <>
                      <Link to={`/recursos/editar/${recurso.id}`} className="btn-secondary text-sm py-1 px-3">
                        Editar
                      </Link>
                      <button onClick={() => eliminarRecurso(recurso.id)} className="btn-danger text-sm py-1 px-3">
                        Eliminar
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PrivateRoute>
  );
}