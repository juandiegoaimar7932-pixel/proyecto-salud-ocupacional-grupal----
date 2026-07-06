import { Download, FileText, Shield, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';

const CentroDescargas = () => {
  const certificados = [
    {
      id: 1,
      fecha: '9/5/2026',
      campaña: 'Examen Visual',
      resultado: 'Resultado: Apto',
      estado: 'Atendido',
    },
    {
      id: 2,
      fecha: '21/3/2026',
      campaña: 'Control Ergonómico',
      resultado: 'Resultado: Apto con Restricciones',
      estado: 'Atendido',
    },
    {
      id: 3,
      fecha: '14/6/2025',
      campaña: 'Triaje Anual 2025',
      resultado: 'Resultado: Apto',
      estado: 'Atendido',
    },
    {
      id: 4,
      fecha: '17/4/2025',
      campaña: 'Audiometría',
      resultado: 'Resultado: Apto',
      estado: 'Atendido',
    },
    {
      id: 5,
      fecha: '9/2/2025',
      campaña: 'Evaluación Psicológica',
      resultado: 'Resultado: Apto',
      estado: 'Atendido',
    },
  ];

  const handleDownloadCertificate = (certificado) => {
    alert(`Descargando certificado de ${certificado.campaña} (simulado)`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Centro de Descargas</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Mis Certificados Médicos</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Fecha</th>
                <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Campaña</th>
                <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Estado</th>
                <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Acción</th>
              </tr>
            </thead>
            <tbody>
              {certificados.map((certificado) => (
                <tr key={certificado.id} className="border-b border-gray-50">
                  <td className="py-3 px-2 text-sm text-gray-500">{certificado.fecha}</td>
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{certificado.campaña}</p>
                      <p className="text-xs text-gray-400">{certificado.resultado}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                      {certificado.estado}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <button
                      onClick={() => handleDownloadCertificate(certificado)}
                      className="flex items-center px-3 py-1.5 text-sm text-white rounded-lg hover:opacity-90"
                      style={{ backgroundColor: '#14213d' }}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Descargar PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-800 mb-1">Certificados Oficiales</h3>
              <p className="text-xs text-blue-700">
                Todos los certificados incluyen firmas digitales y códigos de verificación QR. Son documentos oficiales válidos para cualquier trámite.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start">
            <div className="p-2 bg-green-100 rounded-lg mr-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-green-800 mb-1">Disponibilidad</h3>
              <p className="text-xs text-green-700">
                Los certificados están disponibles para descarga durante 2 años desde la fecha de emisión. Descárgalos y guárdalos en un lugar seguro.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-start">
            <div className="p-2 bg-purple-100 rounded-lg mr-3">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-purple-800 mb-1">Formato PDF</h3>
              <p className="text-xs text-purple-700">
                Todos los documentos se descargan en formato PDF de alta calidad, listos para imprimir o enviar por correo electrónico.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start">
            <div className="p-2 bg-amber-100 rounded-lg mr-3">
              <HelpCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-800 mb-1">¿Necesitas Ayuda?</h3>
              <p className="text-xs text-amber-700">
                Si necesitas un certificado adicional o tienes problemas para descargar, contacta al área de Salud Ocupacional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CentroDescargas;
