import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { campanasAPI } from '../../services/api';

const GestionCampanas = () => {
  const [campanas, setCampanas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCampana, setEditingCampana] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Programada',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCampanas();
  }, []);

  const loadCampanas = async () => {
    try {
      const response = await campanasAPI.getAll();
      setCampanas(response.data);
    } catch (error) {
      console.error('Error al cargar las campañas:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingCampana) {
        await campanasAPI.update(editingCampana._id, formData);
      } else {
        await campanasAPI.create(formData);
      }
      setShowModal(false);
      setFormData({ nombre: '', fechaInicio: '', fechaFin: '', estado: 'Programada' });
      setEditingCampana(null);
      loadCampanas();
    } catch (error) {
      console.error('Error al guardar la campaña:', error);
      alert('Error al guardar la campaña');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (campana) => {
    setEditingCampana(campana);
    setFormData({
      nombre: campana.nombre,
      fechaInicio: campana.fechaInicio ? campana.fechaInicio.split('T')[0] : '',
      fechaFin: campana.fechaFin ? campana.fechaFin.split('T')[0] : '',
      estado: campana.estado || 'Programada',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta campaña?')) {
      try {
        await campanasAPI.delete(id);
        loadCampanas();
      } catch (error) {
        console.error('Error al eliminar la campaña:', error);
        alert('Error al eliminar la campaña');
      }
    }
  };

  const getStatusColor = (estado) => {
    switch (estado) {
      case 'Programada':
        return 'bg-yellow-100 text-yellow-800';
      case 'En curso':
        return 'bg-green-100 text-green-800';
      case 'Finalizada':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gestión de Campañas</h1>
        <button
          onClick={() => {
            setEditingCampana(null);
            setFormData({ nombre: '', fechaInicio: '', fechaFin: '', estado: 'Programada' });
            setShowModal(true);
          }}
          className="flex items-center px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: '#2563EB' }}
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Campaña
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campanas.map((campana) => (
          <div key={campana._id} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{campana.nombre}</h3>
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(campana.estado)}`}>
                {campana.estado}
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-500 mb-4">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {campana.fechaInicio ? new Date(campana.fechaInicio).toLocaleDateString() : 'Sin fecha'} - {campana.fechaFin ? new Date(campana.fechaFin).toLocaleDateString() : 'Sin fecha'}
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(campana)}
                className="flex items-center px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit className="w-4 h-4 mr-1" />
                Editar
              </button>
              <button
                onClick={() => handleDelete(campana._id)}
                className="flex items-center px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {editingCampana ? 'Editar Campaña' : 'Nueva Campaña'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  value={formData.fechaInicio}
                  onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  value={formData.fechaFin}
                  onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Programada">Programada</option>
                  <option value="En curso">En curso</option>
                  <option value="Finalizada">Finalizada</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 text-white rounded-lg transition-colors disabled:opacity-50"
                  style={{ backgroundColor: '#2563EB' }}
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionCampanas;
