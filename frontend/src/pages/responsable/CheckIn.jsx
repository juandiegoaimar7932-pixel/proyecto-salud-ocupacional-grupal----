import { useState, useEffect } from 'react';
import { Search, UserCheck, Calendar, User, Mail, Briefcase, Edit, Trash2 } from 'lucide-react';
import { trabajadoresAPI, asistenciasAPI } from '../../services/api';

const CheckIn = () => {
  const [dni, setDni] = useState('');
  const [trabajador, setTrabajador] = useState(null);
  const [observaciones, setObservaciones] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [asistencias, setAsistencias] = useState([]);
  const [editingAsistencia, setEditingAsistencia] = useState(null);
  const [editObservaciones, setEditObservaciones] = useState('');
  const [editFecha, setEditFecha] = useState('');

  useEffect(() => {
    loadAsistencias();
  }, []);

  const loadAsistencias = async () => {
    try {
      const response = await asistenciasAPI.getReport();
      setAsistencias(response.data);
    } catch (error) {
      console.error('Error al cargar asistencias:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!dni.trim()) return;
    
    setLoading(true);
    setMessage('');
    setTrabajador(null);
    
    try {
      const response = await trabajadoresAPI.getByDNI(dni);
      if (response.data) {
        setTrabajador(response.data);
        setMessage('');
      }
    } catch (error) {
      console.error('Error al buscar trabajador:', error);
      setMessage('Trabajador no encontrado');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    if (!trabajador) return;
    
    setCheckInLoading(true);
    try {
      await asistenciasAPI.register({
        trabajadorId: trabajador._id,
        observaciones: observaciones,
      });
      setMessage('Check-in registrado exitosamente!');
      setTrabajador(null);
      setDni('');
      setObservaciones('');
      loadAsistencias();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error al registrar check-in:', error);
      setMessage('Error al registrar check-in');
    } finally {
      setCheckInLoading(false);
    }
  };

  const handleEdit = (asistencia) => {
    setEditingAsistencia(asistencia);
    setEditObservaciones(asistencia.observaciones || '');
    setEditFecha(asistencia.fecha ? new Date(asistencia.fecha).toISOString().split('T')[0] : '');
  };

  const handleCancelEdit = () => {
    setEditingAsistencia(null);
    setEditObservaciones('');
    setEditFecha('');
  };

  const handleSaveEdit = async () => {
    if (!editingAsistencia) return;
    
    try {
      await asistenciasAPI.update(editingAsistencia._id, {
        observaciones: editObservaciones,
        fecha: editFecha ? new Date(editFecha) : undefined,
      });
      setMessage('Asistencia actualizada exitosamente!');
      setEditingAsistencia(null);
      setEditObservaciones('');
      setEditFecha('');
      loadAsistencias();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error al actualizar asistencia:', error);
      const errorMsg = error.response?.data?.message || 'Error al actualizar asistencia';
      setMessage(errorMsg);
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta asistencia?')) {
      try {
        await asistenciasAPI.delete(id);
        setMessage('Asistencia eliminada exitosamente!');
        loadAsistencias();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error al eliminar asistencia:', error);
        const errorMsg = error.response?.data?.message || 'Error al eliminar asistencia';
        setMessage(errorMsg);
        setTimeout(() => setMessage(''), 5000);
      }
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Registro de Asistencia</h1>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${message.includes('exitosamente') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl mb-6">
        <h2 className="text-base font-semibold text-gray-800 mb-3">Búsqueda de Trabajador</h2>
        
        <form onSubmit={handleSearch} className="flex gap-3 items-end">
          <div className="flex-1">
            <input
              type="text"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              placeholder="Buscar por DNI"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center px-5 py-2 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: '#14213d' }}
          >
            <Search className="w-5 h-5 mr-2" />
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>

      {trabajador && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl mb-6">
          <div className="flex items-center mb-6">
            <div className="p-4 bg-blue-100 rounded-full mr-4">
              <UserCheck className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{trabajador.nombre}</h2>
              <p className="text-gray-600">DNI: {trabajador.dni}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-500 mr-3" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-800">{trabajador.email}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Briefcase className="w-5 h-5 text-gray-500 mr-3" />
              <div>
                <p className="text-xs text-gray-500">Área</p>
                <p className="text-sm font-medium text-gray-800">{trabajador.areaId?.nombre || 'No asignado'}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-500 mr-3" />
              <div>
                <p className="text-xs text-gray-500">Cargo</p>
                <p className="text-sm font-medium text-gray-800">{trabajador.cargo || 'No asignado'}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-gray-500 mr-3" />
              <div>
                <p className="text-xs text-gray-500">Fecha Actual</p>
                <p className="text-sm font-medium text-gray-800">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Observaciones</label>
            <textarea
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              placeholder="Ingrese observaciones (opcional)"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleCheckIn}
              disabled={checkInLoading}
              className="flex items-center px-6 py-3 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#22c55e' }}
            >
              <UserCheck className="w-5 h-5 mr-2" />
              {checkInLoading ? 'Registrando...' : 'Registrar Check-in'}
            </button>
          </div>
        </div>
      )}

      {/* Modal para editar asistencia */}
      {editingAsistencia && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Editar Asistencia</h2>
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                Trabajador: {editingAsistencia.trabajadorId?.nombre || 'Desconocido'}
              </p>
              <p className="text-sm text-gray-500">
                DNI: {editingAsistencia.trabajadorId?.dni || 'Desconocido'}
              </p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
              <input
                type="date"
                value={editFecha}
                onChange={(e) => setEditFecha(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Observaciones</label>
              <textarea
                value={editObservaciones}
                onChange={(e) => setEditObservaciones(e.target.value)}
                placeholder="Ingrese observaciones"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 text-white rounded-lg hover:opacity-90"
                style={{ backgroundColor: '#14213d' }}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de asistencias */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Historial de Asistencias</h2>
        {asistencias.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No hay asistencias registradas</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                  <th className="pb-3 pl-2">#</th>
                  <th className="pb-3">Trabajador</th>
                  <th className="pb-3">DNI</th>
                  <th className="pb-3">Fecha</th>
                  <th className="pb-3">Observaciones</th>
                  <th className="pb-3 text-right pr-2">Acciones</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {asistencias.map((asistencia, index) => (
                  <tr key={asistencia._id} className="border-t border-gray-100">
                    <td className="py-3 pl-2 text-gray-600">{index + 1}</td>
                    <td className="py-3 font-medium text-gray-800">{asistencia.trabajadorId?.nombre || 'Desconocido'}</td>
                    <td className="py-3 text-gray-600">{asistencia.trabajadorId?.dni || 'Desconocido'}</td>
                    <td className="py-3 text-gray-600">{asistencia.fecha ? new Date(asistencia.fecha).toLocaleDateString() : 'Sin fecha'}</td>
                    <td className="py-3 text-gray-600">{asistencia.observaciones || 'Sin observaciones'}</td>
                    <td className="py-3 text-right pr-2">
                      <button
                        onClick={() => handleEdit(asistencia)}
                        className="text-blue-600 mr-3 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4 inline" />
                      </button>
                      <button
                        onClick={() => handleDelete(asistencia._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckIn;
