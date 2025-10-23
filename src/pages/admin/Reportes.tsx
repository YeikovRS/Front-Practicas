import { useState } from 'react';
import { BarChart3, Download, TrendingUp, Users, FileText, Eye, Filter } from 'lucide-react';

interface ReporteData {
  id: string;
  titulo: string;
  tipo: 'general' | 'facultad' | 'docente' | 'planes';
  fechaGeneracion: string;
  estado: 'generado' | 'procesando' | 'error';
  descripcion: string;
  registros: number;
}

export function Reportes() {
  const [filtroTipo, setFiltroTipo] = useState<string>('todos');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [generandoReporte, setGenerandoReporte] = useState<string | null>(null);

  const reportesDisponibles: ReporteData[] = [
    {
      id: '1',
      titulo: 'Reporte General del Sistema',
      tipo: 'general',
      fechaGeneracion: '2025-01-20',
      estado: 'generado',
      descripcion: 'Estadísticas completas del sistema SGPM',
      registros: 245
    },
    {
      id: '2',
      titulo: 'Rendimiento por Facultades',
      tipo: 'facultad',
      fechaGeneracion: '2025-01-19',
      estado: 'generado',
      descripcion: 'Análisis comparativo entre facultades',
      registros: 8
    },
    {
      id: '3',
      titulo: 'Actividad Docente',
      tipo: 'docente',
      fechaGeneracion: '2025-01-18',
      estado: 'procesando',
      descripcion: 'Participación y cumplimiento docente',
      registros: 156
    },
    {
      id: '4',
      titulo: 'Estado de Planes de Mejoramiento',
      tipo: 'planes',
      fechaGeneracion: '2025-01-17',
      estado: 'generado',
      descripcion: 'Seguimiento detallado de todos los planes',
      registros: 89
    }
  ];

  const metricsData = [
    { label: 'Total Usuarios', value: '245', icon: Users, color: 'blue' },
    { label: 'Planes Activos', value: '89', icon: FileText, color: 'green' },
    { label: 'Reportes Generados', value: '156', icon: BarChart3, color: 'purple' },
    { label: 'Tasa de Cumplimiento', value: '87%', icon: TrendingUp, color: 'emerald' },
  ];

  const reportesFiltrados = reportesDisponibles.filter(reporte => 
    filtroTipo === 'todos' || reporte.tipo === filtroTipo
  );

  const generarReporte = async (tipo: string) => {
    setGenerandoReporte(tipo);
    // Simular generación de reporte
    await new Promise(resolve => setTimeout(resolve, 2000));
    setGenerandoReporte(null);
    console.log(`Generando reporte: ${tipo}`);
  };

  const descargarReporte = (reporteId: string) => {
    console.log(`Descargando reporte: ${reporteId}`);
    // Aquí iría la lógica de descarga
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'generado': return 'bg-green-100 text-green-700 border-green-200';
      case 'procesando': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'error': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'general': return 'bg-blue-100 text-blue-700';
      case 'facultad': return 'bg-purple-100 text-purple-700';
      case 'docente': return 'bg-green-100 text-green-700';
      case 'planes': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div 
      className="min-h-screen py-8"
      style={{
        backgroundImage: 'url(https://gestion.santototunja.edu.co/wp-content/uploads/2021/06/Santoto_Tunja_Produccion_fotografica_21.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">
            Reportes del Sistema
          </h1>
          <p className="text-slate-800 font-medium drop-shadow">
            Genera y descarga reportes detallados del sistema SGPM
          </p>
        </div>

      {/* Métricas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metricsData.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'from-blue-500 to-blue-600',
            green: 'from-green-500 to-green-600',
            purple: 'from-purple-500 to-purple-600',
            emerald: 'from-emerald-500 to-emerald-600',
          };

          return (
            <div key={index} className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[metric.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">{metric.value}</p>
                <p className="text-sm text-slate-600">{metric.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Generación de Reportes */}
      <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40 mb-8">
        <div className="p-6 border-b border-white/30">
          <h2 className="text-lg font-semibold text-slate-900">Generar Nuevo Reporte</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Fecha Inicio
              </label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Fecha Fin
              </label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tipo de Reporte
              </label>
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="todos">Todos los tipos</option>
                <option value="general">General</option>
                <option value="facultad">Por Facultad</option>
                <option value="docente">Docentes</option>
                <option value="planes">Planes</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['general', 'facultad', 'docente', 'planes'].map((tipo) => (
              <button
                key={tipo}
                onClick={() => generarReporte(tipo)}
                disabled={generandoReporte === tipo}
                className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="text-center">
                  <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-900 capitalize">
                    {generandoReporte === tipo ? 'Generando...' : `Reporte ${tipo}`}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de Reportes */}
      <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40">
        <div className="p-6 border-b border-white/30">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Reportes Disponibles</h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-slate-400" />
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className="px-3 py-1 border border-slate-200 rounded-lg text-sm"
              >
                <option value="todos">Todos</option>
                <option value="general">General</option>
                <option value="facultad">Facultad</option>
                <option value="docente">Docente</option>
                <option value="planes">Planes</option>
              </select>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {reportesFiltrados.map((reporte) => (
              <div key={reporte.id} className="flex items-center justify-between p-4 bg-white/40 border-2 border-white/30 rounded-xl hover:bg-white/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{reporte.titulo}</h3>
                    <p className="text-sm text-slate-600">{reporte.descripcion}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTipoColor(reporte.tipo)}`}>
                        {reporte.tipo}
                      </span>
                      <span className="text-xs text-slate-500">
                        {reporte.registros} registros
                      </span>
                      <span className="text-xs text-slate-500">
                        {reporte.fechaGeneracion}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(reporte.estado)}`}>
                    {reporte.estado}
                  </span>
                  <div className="flex space-x-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => descargarReporte(reporte.id)}
                      disabled={reporte.estado !== 'generado'}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}