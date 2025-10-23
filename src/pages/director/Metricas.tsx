import { useState } from 'react';
import { BarChart3, TrendingUp, Target, Award, Users, FileText } from 'lucide-react';

export function Metricas() {
  // Período académico que estamos viendo
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState('2025-1');

  // Datos principales de la universidad
  const metricasInstitucionales = [
    { label: 'Índice de Calidad Global', valor: '4.3/5.0', cambio: '+0.2', tendencia: 'up', color: 'emerald' },
    { label: 'Participación Docente', valor: '92%', cambio: '+5%', tendencia: 'up', color: 'blue' },
    { label: 'Tiempo Promedio Respuesta', valor: '6.2 días', cambio: '-1.3', tendencia: 'up', color: 'purple' },
    { label: 'Satisfacción General', valor: '87%', cambio: '+3%', tendencia: 'up', color: 'orange' },
  ];

  const metricasPorFacultad = [
    { 
      facultad: 'Ingeniería', 
      docentes: 45, 
      planes: 23, 
      cumplimiento: 92, 
      calidad: 4.5,
      tendencia: 'up',
      cambio: '+2%'
    },
    { 
      facultad: 'Ciencias', 
      docentes: 38, 
      planes: 18, 
      cumplimiento: 88, 
      calidad: 4.2,
      tendencia: 'up',
      cambio: '+1%'
    },
    { 
      facultad: 'Humanidades', 
      docentes: 42, 
      planes: 20, 
      cumplimiento: 85, 
      calidad: 4.1,
      tendencia: 'stable',
      cambio: '0%'
    },
    { 
      facultad: 'Economía', 
      docentes: 35, 
      planes: 16, 
      cumplimiento: 90, 
      calidad: 4.3,
      tendencia: 'up',
      cambio: '+3%'
    },
    { 
      facultad: 'Derecho', 
      docentes: 28, 
      planes: 12, 
      cumplimiento: 94, 
      calidad: 4.6,
      tendencia: 'up',
      cambio: '+4%'
    }
  ];

  const indicadoresClave = [
    { 
      indicador: 'Eficiencia Operativa', 
      valor: 89, 
      meta: 95, 
      descripcion: 'Porcentaje de procesos completados en tiempo',
      color: 'blue'
    },
    { 
      indicador: 'Calidad Académica', 
      valor: 86, 
      meta: 90, 
      descripcion: 'Índice compuesto de calidad educativa',
      color: 'green'
    },
    { 
      indicador: 'Innovación Pedagógica', 
      valor: 78, 
      meta: 85, 
      descripcion: 'Adopción de nuevas metodologías',
      color: 'purple'
    },
    { 
      indicador: 'Satisfacción Estudiantil', 
      valor: 91, 
      meta: 95, 
      descripción: 'Nivel de satisfacción reportado',
      color: 'orange'
    }
  ];

  const tendenciasMensuales = [
    { mes: 'Ene', planes: 15, cumplimiento: 85, calidad: 4.1 },
    { mes: 'Feb', planes: 18, cumplimiento: 87, calidad: 4.2 },
    { mes: 'Mar', planes: 22, cumplimiento: 89, calidad: 4.3 },
    { mes: 'Abr', planes: 25, cumplimiento: 91, calidad: 4.4 },
    { mes: 'May', planes: 28, cumplimiento: 92, calidad: 4.5 },
  ];

  const getTendenciaIcon = (tendencia: string) => {
    switch (tendencia) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  return (
    <div 
      className="min-h-screen py-8"
      style={{
        backgroundImage: 'url(https://santotostereo.co/wp-content/uploads/2025/08/2-fachada-color-final-e1756410809179-1140x694.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">
                Métricas Institucionales
              </h1>
              <p className="text-slate-800 font-medium drop-shadow">
                Indicadores clave de rendimiento y calidad académica
              </p>
            </div>
          <div className="flex items-center space-x-4">
            <select
              value={periodoSeleccionado}
              onChange={(e) => setPeriodoSeleccionado(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="2025-1">2025 - Semestre I</option>
              <option value="2024-2">2024 - Semestre II</option>
              <option value="2024-1">2024 - Semestre I</option>
            </select>
          </div>
        </div>
      </div>

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metricasInstitucionales.map((metrica, index) => {
          const colorClasses = {
            emerald: 'from-emerald-500 to-emerald-600',
            blue: 'from-blue-500 to-blue-600',
            purple: 'from-purple-500 to-purple-600',
            orange: 'from-orange-500 to-orange-600',
          };

          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[metrica.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center space-x-1">
                  {getTendenciaIcon(metrica.tendencia)}
                  <span className={`text-sm font-medium ${
                    metrica.tendencia === 'up' ? 'text-green-600' : 
                    metrica.tendencia === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {metrica.cambio}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">{metrica.valor}</p>
                <p className="text-sm text-slate-600">{metrica.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Indicadores Clave de Rendimiento */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Indicadores Clave de Rendimiento (KPI)</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {indicadoresClave.map((kpi, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">{kpi.indicador}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Meta: {kpi.meta}%</span>
                    <Target className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        kpi.valor >= kpi.meta ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        kpi.valor >= kpi.meta * 0.8 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}
                      style={{ width: `${(kpi.valor / kpi.meta) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-bold text-slate-900">{kpi.valor}%</span>
                    <span className={`text-sm font-medium ${
                      kpi.valor >= kpi.meta ? 'text-green-600' : 
                      kpi.valor >= kpi.meta * 0.8 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {kpi.valor >= kpi.meta ? 'Meta alcanzada' : 
                       kpi.valor >= kpi.meta * 0.8 ? 'En progreso' : 'Requiere atención'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600">{kpi.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rendimiento por Facultad */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Rendimiento por Facultad</h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 rounded-xl">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Facultad</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Docentes</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Planes</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Cumplimiento</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Calidad</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Tendencia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {metricasPorFacultad.map((facultad, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-medium text-slate-900">{facultad.facultad}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-900">{facultad.docentes}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-900">{facultad.planes}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              facultad.cumplimiento >= 90 ? 'bg-green-500' :
                              facultad.cumplimiento >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${facultad.cumplimiento}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-900">{facultad.cumplimiento}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className="text-slate-900">{facultad.calidad}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        {getTendenciaIcon(facultad.tendencia)}
                        <span className={`text-sm font-medium ${
                          facultad.tendencia === 'up' ? 'text-green-600' : 
                          facultad.tendencia === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {facultad.cambio}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Tendencias Temporales */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Tendencias Temporales</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Planes Asignados</h3>
              <div className="space-y-3">
                {tendenciasMensuales.map((mes, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{mes.mes}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${(mes.planes / 30) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 w-8">{mes.planes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Cumplimiento (%)</h3>
              <div className="space-y-3">
                {tendenciasMensuales.map((mes, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{mes.mes}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-green-500"
                          style={{ width: `${mes.cumplimiento}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 w-8">{mes.cumplimiento}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Calidad Promedio</h3>
              <div className="space-y-3">
                {tendenciasMensuales.map((mes, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{mes.mes}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-purple-500"
                          style={{ width: `${(mes.calidad / 5) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 w-8">{mes.calidad}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}