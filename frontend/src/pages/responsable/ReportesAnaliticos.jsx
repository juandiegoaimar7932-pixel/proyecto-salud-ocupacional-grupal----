import { Download, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ReportesAnaliticos = () => {
  const datosCumplimiento = [
    { name: 'Recursos Humanos', cumplimiento: 92 },
    { name: 'Producción', cumplimiento: 88 },
    { name: 'Logística', cumplimiento: 85 },
    { name: 'Finanzas', cumplimiento: 95 },
    { name: 'Marketing', cumplimiento: 78 },
    { name: 'Ventas', cumplimiento: 90 },
    { name: 'IT', cumplimiento: 83 },
    { name: 'Calidad', cumplimiento: 98 },
  ];

  const datosEstado = [
    { name: 'Cumplieron', value: 296, color: '#22c55e' },
    { name: 'Pendientes', value: 52, color: '#ef4444' },
  ];

  const coloresBarras = ['#1e3a8a', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe', '#eff6ff'];

  const handleDownloadExcel = () => {
    alert('Descarga de Excel iniciada (simulada)');
  };

  const handleDownloadPDF = () => {
    alert('Descarga de PDF iniciada (simulada)');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Reportes por Área</h1>
        <div className="flex gap-2">
          <button
            onClick={handleDownloadExcel}
            className="flex items-center px-4 py-2 text-white rounded-lg hover:opacity-90"
            style={{ backgroundColor: '#22c55e' }}
          >
            <Download className="w-4 h-4 mr-2" />
            Excel
          </button>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center px-4 py-2 text-white rounded-lg hover:opacity-90"
            style={{ backgroundColor: '#ef4444' }}
          >
            <FileText className="w-4 h-4 mr-2" />
            PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Seleccionar Campaña</label>
        <input
          type="text"
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Cumplimiento por Área</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={datosCumplimiento} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 11 }}
                  interval={0}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  domain={[0, 100]}
                  tick={{ fontSize: 11 }}
                  label={{ value: '% Cumplimiento', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    borderRadius: '8px', 
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar 
                  dataKey="cumplimiento" 
                  name="Cumplimiento"
                  radius={[8, 8, 0, 0]}
                >
                  {datosCumplimiento.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={coloresBarras[index % coloresBarras.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Estado General</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={datosEstado}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {datosEstado.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    borderRadius: '8px', 
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 20 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumen General</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">348</p>
            <p className="text-xs text-gray-500">Total de Empleados</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-600">296</p>
            <p className="text-xs text-green-700">Atendidos</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-red-600">52</p>
            <p className="text-xs text-red-700">Pendientes</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">85%</p>
            <p className="text-xs text-blue-700">Cumplimiento</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportesAnaliticos;
