import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from '../lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import PrivateRoute from '../components/PrivateRoute';

export default function EditarRecurso() {
  const { id } = useParams();
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [capacidad, setCapacidad] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const cargarRecurso = async () => {
      const docRef = doc(db, 'recursos', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setNombre(data.nombre);
        setDescripcion(data.descripcion);
        setCapacidad(data.capacidad);
      }
    };
    cargarRecurso();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const docRef = doc(db, 'recursos', id);
    await updateDoc(docRef, {
      nombre,
      descripcion,
      capacidad: parseInt(capacidad)
    });
    navigate('/recursos');
  };

  return (
    <PrivateRoute adminOnly={true}>
      <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-6">Editar Recurso</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full border p-2 rounded"
              rows="3"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Capacidad</label>
            <input
              type="number"
              value={capacidad}
              onChange={(e) => setCapacidad(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <button type="submit" className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600">
            Actualizar
          </button>
        </form>
      </div>
    </PrivateRoute>
  );
}