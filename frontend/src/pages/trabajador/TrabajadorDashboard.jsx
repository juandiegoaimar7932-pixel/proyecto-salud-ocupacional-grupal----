import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Download, LogOut, Shield, AlertTriangle, Clock, CheckCircle } from 'lucide-react';

const TrabajadorDashboard = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    {
      icon: Home,
      label: 'Inicio',
      path: '/trabajador',
    },
    {
      icon: Calendar,
      label: 'Mis Citas',
      path: '/trabajador/citas',
    },
    {
      icon: Download,
      label: 'Mis Descargas',
      path: '/trabajador/descargas',
    },
  ];

  const InicioTrabajador = () => {
    const evaluacionesPendientes = [
      {
        nombre: 'Triaje Anual 2026',
        fecha: '14 de junio de 2026',
        ubicacion: 'Centro Médico Principal',
        diasRestantes: 21,
      },
      {
        nombre: 'Audiometría',
        fecha: '2 de junio de 2026',
        ubicacion: 'Consultorio B',
        diasRestantes: 9,
      },
    ];

    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Hola, Juan Pérez</h1>
          <p className="text-sm text-gray-500">Bienvenido a tu panel de salud ocupacional</p>
        </div>

        {/* Alerta de control pendiente */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <div className="flex items-start">
            <div className="p-2 bg-amber-100 rounded-lg mr-3">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-800">Control Pendiente</h3>
              <p className="text-sm text-amber-700">Tienes evaluaciones médicas próximas que requieren tu atención</p>
            </div>
          </div>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500 mb-1">Citas Pendientes</p>
                <p className="text-2xl font-bold text-gray-800">2</p>
              </div>
              <div className="p-3 bg-amber-100 rounded-lg">
                <Clock className="w-6 h-6 text-amber-500" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500 mb-1">Citas Completadas</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Próximas evaluaciones */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Próximas Evaluaciones</h2>
          <div className="space-y-4">
            {evaluacionesPendientes.map((evaluacion, index) => (
              <div key={index} className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-500">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{evaluacion.nombre}</h3>
                  <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                    {evaluacion.diasRestantes} días restantes
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1">Fecha: {evaluacion.fecha}</p>
                <p className="text-xs text-gray-500">Ubicación: {evaluacion.ubicacion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-56 text-white flex flex-col" style={{ backgroundColor: '#1e3a8a' }}>
        <div className="p-5">
          <div className="flex items-center mb-8">
            <div className="p-2 bg-gray-800 rounded-lg mr-3">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xs font-semibold">Salud Ocupacional</h2>
              <p className="text-xs text-gray-300">Trabajador</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg text-sm transition-colors duration-200 ${
                  location.pathname === item.path || (item.path === '/trabajador' && location.pathname === '/trabajador')
                    ? 'bg-gray-700/50'
                    : 'hover:bg-gray-700/30'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-3 rounded-lg text-sm hover:bg-gray-700/30 transition-colors duration-200"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 overflow-auto">
        {location.pathname === '/trabajador' ? (
          <div className="p-6">
            <InicioTrabajador />
          </div>
        ) : (
          <div className="p-6">
            <Outlet />
          </div>
        )}
      </div>
    </div>
  );
};

export default TrabajadorDashboard;