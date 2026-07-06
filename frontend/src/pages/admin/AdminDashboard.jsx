import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Building2, UserPlus, LogOut, Shield, ClipboardList, Users, Activity } from 'lucide-react';

const AdminDashboard = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    {
      icon: Home,
      label: 'Inicio',
      path: '/admin',
    },
    {
      icon: Building2,
      label: 'Gestión de Áreas',
      path: '/admin/areas',
    },
    {
      icon: UserPlus,
      label: 'Registro de Personal',
      path: '/admin/trabajadores',
    },
  ];

  // Componente de la página de inicio
  const AdminInicio = () => {
    const stats = [
      { label: 'Total de Áreas', value: '12', icon: Building2, color: 'bg-blue-100 text-blue-500' },
      { label: 'Usuarios Activos', value: '348', icon: Users, color: 'bg-green-100 text-green-400' },
      { label: 'Campañas Activas', value: '3', icon: Activity, color: 'bg-purple-100 text-purple-400' },
    ];

    const actividades = [
      { titulo: 'Nueva área creada', usuario: 'Admin', fecha: '2026-05-25 10:30', color: 'bg-green-500' },
      { titulo: 'Trabajador registrado', usuario: 'María González', fecha: '2026-05-25 09:15', color: 'bg-purple-500' },
      { titulo: 'Área actualizada', usuario: 'Admin', fecha: '2026-05-24 16:45', color: 'bg-blue-500' },
      { titulo: 'Campaña médica programada', usuario: 'Dr. Pérez', fecha: '2026-05-24 14:20', color: 'bg-purple-500' },
      { titulo: 'Usuario desactivado', usuario: 'Admin', fecha: '2026-05-23 11:00', color: 'bg-red-500' },
    ];

    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Panel de Administración</h1>
        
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

        {/* Últimas Acciones */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <ClipboardList className="w-5 h-5 text-blue-500" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Últimas Acciones del Sistema</h2>
          </div>
          <div className="space-y-3">
            {actividades.map((act, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mr-4 ${act.color}`} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{act.titulo}</p>
                  <p className="text-xs text-gray-500">Por: {act.usuario}</p>
                </div>
                <p className="text-xs text-gray-400">{act.fecha}</p>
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
              <p className="text-xs text-gray-300">Administrador</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg text-sm transition-colors duration-200 ${
                  (location.pathname === item.path || (item.path === '/admin' && location.pathname === '/admin'))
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
        {location.pathname === '/admin' ? (
          <div className="p-6">
            <AdminInicio />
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

export default AdminDashboard;
