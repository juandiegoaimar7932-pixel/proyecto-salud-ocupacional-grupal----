import { useState, useEffect } from 'react';
import { Calendar, Send, FileText, Edit, Trash2, Plus } from 'lucide-react';
import { campanasAPI, areasAPI } from '../../services/api';

const ProgramarCampana = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    tipoEvaluacion: '',
    areasSeleccionadas: [],
    estado: 'Programada',
  });
  const [areas, setAreas] = useState([]);
  const [campanas, setCampanas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [editingCampana, setEditingCampana] = useState(null);
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [areasResponse, campanasResponse] = await Promise.all([
          areasAPI.getAll(),
          campanasAPI.getAll()
        ]);
        setAreas(areasResponse.data);
        setCampanas(campanasResponse.data);
      } catch (error) {
        console.error('Error al cargar datos:', error);
      }
    };
    loadData();
  }, []);

  const loadCampanas = async () => {
    try {
      const response = await campanasAPI.getAll();
      setCampanas(response.data);
    } catch (error) {
      console.error('Error al cargar campañas:', error);
    }
  };

  const toggleArea = (area) => {
    setFormData(prev => ({
      ...prev,
      areasSeleccionadas: prev.areasSeleccionadas.includes(area)
        ? prev.areasSeleccionadas.filter(a => a !== area)
        : [...prev.areasSeleccionadas, area]
    }));
  };

  const handleCancel = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      fechaInicio: '',
      fechaFin: '',
      tipoEvaluacion: '',
      areasSeleccionadas: [],
      estado: 'Programada',
    });
    setEditingCampana(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      if (editingCampana) {
        await campanasAPI.update(editingCampana._id, formData);
        setMessage('Campaña actualizada exitosamente!');
      } else {
        await campanasAPI.create({
          nombre: formData.nombre,
          descripcion: formData.descripcion,
          fechaInicio: formData.fechaInicio,
          fechaFin: formData.fechaFin,
          tipoEvaluacion: formData.tipoEvaluacion,
          areasSeleccionadas: formData.areasSeleccionadas,
          estado: formData.estado,
        });
        setMessage('Campaña programada exitosamente!');
      }
      
      setFormData({
        nombre: '',
        descripcion: '',
        fechaInicio: '',
        fechaFin: '',
        tipoEvaluacion: '',
        areasSeleccionadas: [],
        estado: 'Programada',
      });
      setEditingCampana(null);
      loadCampanas();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error al guardar campaña:', error);
      setMessage('Error al guardar la campaña');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (campana) => {
    setEditingCampana(campana);
    setFormData({
      nombre: campana.nombre,
      descripcion: campana.descripcion || '',
      fechaInicio: campana.fechaInicio ? campana.fechaInicio.split('T')[0] : '',
      fechaFin: campana.fechaFin ? campana.fechaFin.split('T')[0] : '',
      tipoEvaluacion: campana.tipoEvaluacion || '',
      areasSeleccionadas: campana.areasSeleccionadas || [],
      estado: campana.estado || 'Programada',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta campaña?')) {
      try {
        await campanasAPI.delete(id);
        loadCampanas();
        setMessage('Campaña eliminada exitosamente!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error al eliminar la campaña:', error);
        setMessage('Error al eliminar la campaña');
        setTimeout(() => setMessage(''), 3000);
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
        <h1 className="text-2xl font-bold text-gray-800">Programación de Campaña Médica</h1>
        <button
          onClick={() => {
            setEditingCampana(null);
            setFormData({
              nombre: '',
              descripcion: '',
              fechaInicio: '',
              fechaFin: '',
              tipoEvaluacion: '',
              areasSeleccionadas: [],
              estado: 'Programada',
            });
            setShowForm(!showForm);
          }}
          className="flex items-center px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: '#14213d' }}
        >
          <Plus className="w-5 h-5 mr-2" />
          {showForm ? 'Ocultar Formulario' : 'Nueva Campaña'}
        </button>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${message.includes('exitosamente') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-7 max-w-3xl mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            {editingCampana ? 'Editar Campaña' : 'Nueva Campaña'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título de la Campaña
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                placeholder="Ej: Campaña de Triaje 2026"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                placeholder="Descripción detallada de la campaña médica..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  value={formData.fechaInicio}
                  onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  value={formData.fechaFin}
                  onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Evaluación
              </label>
              <input
                type="text"
                value={formData.tipoEvaluacion}
                onChange={(e) => setFormData({ ...formData, tipoEvaluacion: e.target.value })}
                placeholder="Ej: Triaje, Audiometría, Examen Visual"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado
              </label>
              <select
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Programada">Programada</option>
                <option value="En curso">En curso</option>
                <option value="Finalizada">Finalizada</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Áreas Participantes
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {areas.map((area) => (
                  <button
                    key={area._id}
                    type="button"
                    onClick={() => toggleArea(area.nombre)}
                    className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                      formData.areasSeleccionadas.includes(area.nombre)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {area.nombre}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {formData.areasSeleccionadas.length} área(s) seleccionada(s)
              </p>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center px-6 py-3 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: '#14213d' }}
              >
                <Send className="w-5 h-5 mr-2" />
                {loading ? 'Guardando...' : (editingCampana ? 'Actualizar' : 'Publicar y Notificar Campaña')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de Campañas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-7">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Campañas Programadas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campanas.map((campana) => (
            <div key={campana._id} className="border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-800">{campana.nombre}</h3>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(campana.estado)}`}>
                  {campana.estado}
                </span>
              </div>
              
              {campana.descripcion && (
                <p className="text-sm text-gray-600 mb-3">{campana.descripcion}</p>
              )}
              
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {campana.fechaInicio ? new Date(campana.fechaInicio).toLocaleDateString() : 'Sin fecha'} - {campana.fechaFin ? new Date(campana.fechaFin).toLocaleDateString() : 'Sin fecha'}
                </div>
                {campana.tipoEvaluacion && (
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    {campana.tipoEvaluacion}
                  </div>
                )}
                {campana.areasSeleccionadas && campana.areasSeleccionadas.length > 0 && (
                  <div>
                    <span className="text-xs font-medium text-gray-400">Áreas: </span>
                    {campana.areasSeleccionadas.join(', ')}
                  </div>
                )}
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
        
        {campanas.length === 0 && (
          <p className="text-center text-gray-500 py-8">No hay campañas programadas</p>
        )}
      </div>
    </div>
  );
};

export default ProgramarCampana;
