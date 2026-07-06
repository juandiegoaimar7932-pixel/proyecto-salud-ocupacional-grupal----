import { Clock, CheckCircle, MapPin } from 'lucide-react';

const MisCitas = () => {
  const citas = [
    {
      id: 1,
      titulo: 'Triaje Anual 2026',
      fecha: 'domingo, 14 de junio de 2026',
      ubicacion: 'Centro Médico Principal',
      estado: 'Pendiente',
    },
    {
      id: 2,
      titulo: 'Audiometría',
      fecha: 'martes, 2 de junio de 2026',
      ubicacion: 'Consultorio B',
      estado: 'Pendiente',
    },
    {
      id: 3,
      titulo: 'Examen Visual',
      fecha: 'sábado, 9 de mayo de 2026',
      ubicacion: 'Centro Médico Principal',
      estado: 'Completado',
    },
    {
      id: 4,
      titulo: 'Control Ergonómico',
      fecha: 'sábado, 21 de marzo de 2026',
      ubicacion: 'Consultorio A',
      estado: 'Completado',
    },
    {
      id: 5,
      titulo: 'Triaje Anual 2025',
      fecha: 'sábado, 14 de junio de 2025',
      ubicacion: 'Centro Médico Principal',
      estado: 'Completado',
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mis Citas</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full">
            2 Pendientes
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
            3 Completadas
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {citas.map((cita) => (
          <div 
            key={cita.id} 
            className={`bg-white rounded-xl shadow-sm border border-gray-100 p-5 ${
              cita.estado === 'Pendiente' ? 'border-l-4 border-l-amber-500' : 'border-l-4 border-l-green-500'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-start">
                <div className={`p-2 rounded-lg mr-3 ${
                  cita.estado === 'Pendiente' ? 'bg-amber-100' : 'bg-green-100'
                }`}>
                  {cita.estado === 'Pendiente' ? (
                    <Clock className="w-5 h-5 text-amber-600" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{cita.titulo}</h3>
                  <p className="text-xs text-gray-500">{cita.fecha}</p>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                cita.estado === 'Pendiente' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
              }`}>
                {cita.estado}
              </span>
            </div>
            <div className="flex items-center text-xs text-gray-500 ml-11">
              <MapPin className="w-3 h-3 mr-1" />
              {cita.ubicacion}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MisCitas;