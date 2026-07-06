import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { Home, Calendar, UserCheck, FileText, LogOut, Shield } from 'lucide-react';

const ResponsableDashboard = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    {
      icon: Home,
      label: 'Inicio',
      path: '/responsable',
    },
    {
      icon: Calendar,
      label: 'Programar Campaña',
      path: '/responsable/campanas',
    },
    {
      icon: UserCheck,
      label: 'Check-In',
      path: '/responsable/check-in',
    },
    {
      icon: FileText,
      label: 'Reportes',
      path: '/responsable/reportes',
    },
  ];

  // Componente de Inicio
  const InicioResponsable = () => {
    const stats = [
      { label: 'Campañas Activas', value: '3', icon: Calendar, color: 'bg-purple-100 text-purple-500' },
      { label: 'Check-ins Hoy', value: '24', icon: UserCheck, color: 'bg-blue-100 text-blue-500' },
      { label: 'Reportes', value: '12', icon: FileText, color: 'bg-green-100 text-green-500' },
    ];

    const alertas = [
      { nombre: 'Juan Pérez García', area: 'Producción', observacion: 'Evaluación pendiente: Triaje Anual', vencimiento: '15d' },
      { nombre: 'María López Sánchez', area: 'Logística', observacion: 'Evaluación pendiente: Audiometría', vencimiento: '8d' },
      { nombre: 'Carlos Ruiz Morales', area: 'IT', observacion: 'Evaluación pendiente: Examen Visual', vencimiento: '22d' },
      { nombre: 'Ana Torres Vega', area: 'Finanzas', observacion: 'Evaluación pendiente: Control Ergonómico', vencimiento: '5d' },
    ];

    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Panel de Salud Ocupacional</h1>
        
        {/* Tarjetas de Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alertas Críticas */}
        <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 p-5">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-red-100 rounded-lg mr-3">
              <Shield className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-red-800">Alertas Críticas de Controles Pendientes</h2>
              <p className="text-sm text-red-600">Empleados con evaluaciones vencidas que requieren atención inmediata</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alertas.map((alerta, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-red-500 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{alerta.nombre}</h3>
                  <span className="text-xs font-semibold bg-red-100 text-red-700 px-2 py-1 rounded-full">
                    {alerta.vencimiento} vencido
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1">{alerta.area}</p>
                <p className="text-xs text-red-600">{alerta.observacion}</p>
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
              <p className="text-xs text-gray-300">Responsable de Salud</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg text-sm transition-colors duration-200 ${
                  location.pathname === item.path || (item.path === '/responsable' && location.pathname === '/responsable')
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
        {location.pathname === '/responsable' ? (
          <div className="p-6">
            <InicioResponsable />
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

export default ResponsableDashboard;
