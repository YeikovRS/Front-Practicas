import { useState } from 'react';
import { BarChart3, TrendingUp, Clock, CheckCircle, XCircle, AlertTriangle, Eye, Filter, Download } from 'lucide-react';

interface PlanInstitucional {
  id: string;
  docente: string;
  espacioAcademico: string;
  facultad: string;
  departamento: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado' | 'en_progreso' | 'completado';
  progreso: number;
  fechaInicio: string;
  fechaLimite: string;
  prioridad: 'alta' | 'media' | 'baja';
  decano: string;
}

export function SeguimientoPlanes() {
  const [filtroFacultad, setFiltroFacultad] = useState<string>('todas');
  const [filtroEstado, setFiltroEstado] = useState<string>('todos');
  const [selectedPlan, setSelectedPlan] = useState<PlanInstitucional | null>(null);
  const [decision, setDecision] = useState<'aprobar' | 'rechazar' | null>(null);
  const [observaciones, setObservaciones] = useState('');

  const planes: PlanInstitucional[] = [
    {
      id: '1',
      docente: 'Diego Vela',
      espacioAcademico: 'Machine Learning',
      facultad: 'Ingeniería',
      departamento: 'Sistemas',
      estado: 'en_progreso',
      progreso: 65,
      fechaInicio: '15 Ene 2025',
      fechaLimite: '15 Mar 2025',
      prioridad: 'alta',
      decano: 'Dr. Carlos Rodríguez'
    },
    {
      id: '2',
      docente: 'Ana García',
      espacioAcademico: 'Cálculo Diferencial',
      facultad: 'Ciencias',
      departamento: 'Matemáticas',
      estado: 'aprobado',
      progreso: 90,
      fechaInicio: '10 Ene 2025',
      fechaLimite: '10 Mar 2025',
      prioridad: 'media',
      decano: 'Dra. María González'
    },
    {
      id: '3',
      docente: 'Luis Martínez',
      espacioAcademico: 'Historia Contemporánea',
      facultad: 'Humanidades',
      departamento: 'Historia',
      estado: 'pendiente',
      progreso: 0,
      fechaInicio: '20 Ene 2025',
      fechaLimite: '20 Mar 2025',
      prioridad: 'baja',
      decano: 'Dr. Pedro Sánchez'
    }
  ];

  const facultades = ['todas', 'Ingeniería', 'Ciencias', 'Humanidades', 'Economía'];
  const estados = ['todos', 'pendiente', 'aprobado', 'en_progreso', 'completado', 'rechazado'];

  const planesFiltrados = planes.filter(plan => 
    (filtroFacultad === 'todas' || plan.facultad === filtroFacultad) &&
    (filtroEstado === 'todos' || plan.estado === filtroEstado)
  );

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'pendiente': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'aprobado': return 'bg-green-100 text-green-700 border-green-200';
      case 'rechazado': return 'bg-red-100 text-red-700 border-red-200';
      case 'en_progreso': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completado': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'alta': return 'bg-red-100 text-red-700';
      case 'media': return 'bg-yellow-100 text-yellow-700';
      case 'baja': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleDecision = () => {
    if (selectedPlan && decision) {
      console.log('Decisión Director:', decision, 'Plan:', selectedPlan.id, 'Observaciones:', observaciones);
      setSelectedPlan(null);
      setDecision(null);
      setObservaciones('');
    }
  };

  // Métricas generales
  const totalPlanes = planes.length;
  const planesAprobados = planes.filter(p => p.estado === 'aprobado' || p.estado === 'completado').length;
  const planesPendientes = planes.filter(p => p.estado === 'pendiente').length;
  const progresoPromedio = Math.round(planes.reduce((acc, plan) => acc + plan.progreso, 0) / planes.length);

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
                Seguimiento Institucional de Planes
              </h1>
              <p className="text-slate-800 font-medium drop-shadow">
                Monitoreo y supervisión de todos los planes de mejoramiento
              </p>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-[var(--santoto-primary)] text-white rounded-xl hover:bg-[var(--santoto-primary)]/90 transition-colors">
            <Download className="w-5 h-5" />
            <span>Exportar Reporte</span>
          </button>
        </div>
      </div>

      {/* Métricas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
              <div className="w-12 h-12 bg-[var(--santoto-primary)] rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            <span className="text-2xl font-bold text-slate-900">{totalPlanes}</span>
          </div>
          <p className="text-sm text-slate-600">Total de Planes</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900">{planesAprobados}</span>
          </div>
          <p className="text-sm text-slate-600">Planes Aprobados</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900">{planesPendientes}</span>
          </div>
          <p className="text-sm text-slate-600">Pendientes</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900">{progresoPromedio}%</span>
          </div>
          <p className="text-sm text-slate-600">Progreso Promedio</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Filtros</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Facultad</label>
            <select
              value={filtroFacultad}
              onChange={(e) => setFiltroFacultad(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {facultades.map(facultad => (
                <option key={facultad} value={facultad}>
                  {facultad.charAt(0).toUpperCase() + facultad.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Estado</label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {estados.map(estado => (
                <option key={estado} value={estado}>
                  {estado.charAt(0).toUpperCase() + estado.slice(1).replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Planes */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {planesFiltrados.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl p-6 shadow-sm border transition-all duration-200 cursor-pointer hover:shadow-md ${
                  selectedPlan?.id === plan.id ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200'
                }`}
                onClick={() => setSelectedPlan(plan)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">
                      {plan.espacioAcademico}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {plan.docente} • {plan.facultad} - {plan.departamento}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Decano: {plan.decano}
                    </p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(plan.estado)}`}>
                      {plan.estado.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPrioridadColor(plan.prioridad)}`}>
                      {plan.prioridad}
                    </span>
                  </div>
                </div>

                {/* Barra de Progreso */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Progreso</span>
                    <span className="text-sm text-slate-600">{plan.progreso}%</span>
                  </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-[var(--santoto-primary)] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${plan.progreso}%` }}
                      ></div>
                    </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Inicio: {plan.fechaInicio}</span>
                  <span>Límite: {plan.fechaLimite}</span>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>Revisar</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel de Revisión */}
        <div className="lg:col-span-1">
          {selectedPlan ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 sticky top-8">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Revisión Directorial
                </h3>
                <p className="text-sm text-slate-600">
                  {selectedPlan.espacioAcademico}
                </p>
              </div>

              <div className="p-6 space-y-6">
                {/* Información del Plan */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-medium text-slate-700">Docente:</span>
                      <p className="text-slate-600">{selectedPlan.docente}</p>
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Facultad:</span>
                      <p className="text-slate-600">{selectedPlan.facultad}</p>
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Decano:</span>
                      <p className="text-slate-600">{selectedPlan.decano}</p>
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Progreso:</span>
                      <p className="text-slate-600">{selectedPlan.progreso}%</p>
                    </div>
                  </div>
                </div>

                {/* Decisión Directorial */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Decisión Directorial
                  </label>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setDecision('aprobar')}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                        decision === 'aprobar'
                          ? 'bg-green-100 text-green-700 border-2 border-green-300'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-green-50'
                      }`}
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Aprobar</span>
                    </button>
                    
                    <button
                      onClick={() => setDecision('rechazar')}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                        decision === 'rechazar'
                          ? 'bg-red-100 text-red-700 border-2 border-red-300'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-red-50'
                      }`}
                    >
                      <XCircle className="w-5 h-5" />
                      <span>Rechazar</span>
                    </button>
                  </div>
                </div>

                {/* Observaciones */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Observaciones Institucionales
                  </label>
                  <textarea
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Observaciones desde la dirección académica..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-32 transition-all duration-200"
                  />
                </div>

                {/* Botón de Envío */}
                <button
                  onClick={handleDecision}
                  disabled={!decision}
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Enviar Decisión Directorial
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                Selecciona un Plan
              </h3>
              <p className="text-slate-600">
                Haz clic en un plan para revisar y tomar decisiones institucionales
              </p>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}