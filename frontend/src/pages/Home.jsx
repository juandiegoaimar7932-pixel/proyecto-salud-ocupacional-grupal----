import { Shield, Stethoscope, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const roles = [
    {
      icon: Shield,
      title: 'Administrador',
      description: 'Gestión de áreas y personal',
      link: '/login/Admin',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Stethoscope,
      title: 'Responsable de Salud',
      description: 'Campañas y control médico',
      link: '/login/Responsable',
      color: 'bg-green-100 text-green-500',
    },
    {
      icon: User,
      title: 'Trabajador',
      description: 'Mis citas y documentos',
      link: '/login/Trabajador',
      color: 'bg-purple-100 text-purple-500',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80")',
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(20, 33, 61, 0.9)' }} />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        {/* Card */}
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4" style={{ backgroundColor: '#14213D' }}>
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">
              Sistema de Gestión de Salud Ocupacional
            </h1>
            <p className="text-gray-500 text-sm">
              Seleccione su perfil para continuar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roles.map((role) => (
              <Link
                key={role.title}
                to={role.link}
                className="flex flex-col items-center p-7 border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-md transition-all duration-300 group"
              >
                <div className={`${role.color} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <role.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-800 mb-1">{role.title}</h3>
                <p className="text-xs text-gray-500 text-center">{role.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
