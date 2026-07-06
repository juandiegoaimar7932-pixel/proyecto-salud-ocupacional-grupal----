import { useState, useEffect } from 'react';
import { CreditCard, User, Mail, Briefcase, CircleUser, Edit, Trash2 } from 'lucide-react';
import { trabajadoresAPI, areasAPI } from '../../services/api';

const GestionTrabajadores = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    dni: '',
    email: '',
    areaId: '',
    rol: 'Trabajador',
    password: '123456',
  });
  const [areas, setAreas] = useState([]);
  const [trabajadores, setTrabajadores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingTrabajador, setEditingTrabajador] = useState(null);

  useEffect(() => {
    loadAreas();
    loadTrabajadores();
  }, []);

  const loadAreas = async () => {
    try {
      const response = await areasAPI.getAll();
      setAreas(response.data);
    } catch (error) {
      console.error('Error al cargar las áreas:', error);
    }
  };

  const loadTrabajadores = async () => {
    try {
      const response = await trabajadoresAPI.getAll();
      setTrabajadores(response.data);
    } catch (error) {
      console.error('Error al cargar los trabajadores:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setFormData({
      nombre: '',
      dni: '',
      email: '',
      areaId: '',
      rol: 'Trabajador',
      password: '123456',
    });
    setEditingTrabajador(null);
  };

  const handleEdit = (trabajador) => {
    setEditingTrabajador(trabajador);
    setFormData({
      nombre: trabajador.nombre,
      dni: trabajador.dni,
      email: trabajador.email,
      areaId: trabajador.areaId?._id || trabajador.areaId || '',
      rol: trabajador.rol,
      password: trabajador.password || '123456',
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este trabajador?')) {
      try {
        await trabajadoresAPI.delete(id);
        loadTrabajadores();
      } catch (error) {
        console.error('Error al eliminar el trabajador:', error);
        alert('Error al eliminar el trabajador');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingTrabajador) {
        await trabajadoresAPI.update(editingTrabajador._id, formData);
      } else {
        await trabajadoresAPI.create(formData);
      }
      alert('Trabajador guardado exitosamente!');
      handleCancel();
      loadTrabajadores();
    } catch (error) {
      console.error('Error al guardar el trabajador:', error);
      alert('Error al guardar el trabajador. Verifique que el DNI no esté registrado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Registro de Personal</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-7 max-w-2xl mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {editingTrabajador ? 'Editar Trabajador' : 'Nuevo Trabajador'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              DNI
            </label>
            <input
              type="text"
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              placeholder="Ingrese DNI"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Nombre Completo
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ingrese nombre completo"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Correo Electrónico
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Área
            </label>
            <select
              name="areaId"
              value={formData.areaId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccione un área</option>
              {areas.map((area) => (
                <option key={area._id} value={area._id}>{area.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <CircleUser className="w-4 h-4" />
              Rol
            </label>
            <select
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Trabajador">Trabajador</option>
              <option value="Responsable">Responsable de Salud</option>
              <option value="Admin">Administrador</option>
            </select>
          </div>

          <div className="md:col-span-2 flex justify-end mt-7 gap-3">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#22c55e' }}
            >
              {loading ? 'Guardando...' : (editingTrabajador ? 'Actualizar' : 'Guardar Trabajador')}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Trabajadores Registrados</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                <th className="pb-3 pl-2">#</th>
                <th className="pb-3">DNI</th>
                <th className="pb-3">Nombre</th>
                <th className="pb-3">Área</th>
                <th className="pb-3">Rol</th>
                <th className="pb-3 text-right pr-2">Acciones</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {trabajadores.map((trabajador, index) => (
                <tr key={trabajador._id} className="border-t border-gray-100">
                  <td className="py-3 pl-2 text-gray-600">{index + 1}</td>
                  <td className="py-3 text-gray-800">{trabajador.dni}</td>
                  <td className="py-3 font-medium text-gray-800">{trabajador.nombre}</td>
                  <td className="py-3 text-gray-600">{trabajador.areaId?.nombre || '-'}</td>
                  <td className="py-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {trabajador.rol}
                    </span>
                  </td>
                  <td className="py-3 text-right pr-2">
                    <button
                      onClick={() => handleEdit(trabajador)}
                      className="text-blue-600 mr-3 hover:text-blue-800"
                    >
                      <Edit className="w-4 h-4 inline" />
                    </button>
                    <button
                      onClick={() => handleDelete(trabajador._id)}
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
      </div>
    </div>
  );
};

export default GestionTrabajadores;
