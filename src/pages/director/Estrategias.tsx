import { useState } from 'react';
import { Target, Plus, Edit3, Trash2, CheckCircle, Clock, AlertTriangle, TrendingUp, Award } from 'lucide-react';

interface Estrategia {
  id: string;
  titulo: string;
  descripcion: string;
  objetivo: string;
  fechaInicio: string;
  fechaFin: string;
  estado: 'planificada' | 'en_progreso' | 'completada' | 'pausada';
  progreso: number;
  responsable: string;
  facultadesInvolucradas: string[];
  indicadores: {
    nombre: string;
    valorActual: number;
    valorMeta: number;
    unidad: string;
  }[];
  prioridad: 'alta' | 'media' | 'baja';
}

export function Estrategias() {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [estrategiaEditando, setEstrategiaEditando] = useState<Estrategia | null>(null);
  const [filtroEstado, setFiltroEstado] = useState<string>('todas');

  const estrategias: Estrategia[] = [
    {
      id: '1',
      titulo: 'Transformación Digital Académica',
      descripcion: 'Implementación de tecnologías digitales en procesos académicos y administrativos',
      objetivo: 'Digitalizar el 80% de los procesos académicos para mejorar la eficiencia',
      fechaInicio: '2025-01-01',
      fechaFin: '2025-12-31',
      estado: 'en_progreso',
      progreso: 35,
      responsable: 'Dr. Carlos Mendoza',
      facultadesInvolucradas: ['Ingeniería', 'Ciencias', 'Economía'],
      indicadores: [
        { nombre: 'Procesos Digitalizados', valorActual: 28, valorMeta: 80, unidad: '%' },
        { nombre: 'Satisfacción Docente', valorActual: 4.2, valorMeta: 4.5, unidad: '/5' },
        { nombre: 'Tiempo de Respuesta', valorActual: 6.5, valorMeta: 3.0, unidad: 'días' }
      ],
      prioridad: 'alta'
    },
    {
      id: '2',
      titulo: 'Excelencia en Investigación',
      descripcion: 'Fortalecimiento de capacidades investigativas y producción científica',
      objetivo: 'Incrementar la producción científica en un 40% y mejorar rankings internacionales',
      fechaInicio: '2025-02-01',
      fechaFin: '2026-01-31',
      estado: 'planificada',
      progreso: 0,
      responsable: 'Dra. Ana Rodríguez',
      facultadesInvolucradas: ['Ciencias', 'Ingeniería', 'Humanidades'],
      indicadores: [
        { nombre: 'Publicaciones Indexadas', valorActual: 45, valorMeta: 63, unidad: 'artículos' },
        { nombre: 'Proyectos de Investigación', valorActual: 12, valorMeta: 20, unidad: 'proyectos' },
        { nombre: 'Ranking Internacional', valorActual: 850, valorMeta: 600, unidad: 'posición' }
      ],
      prioridad: 'alta'
    },
    {
      id: '3',
      titulo: 'Sostenibilidad Ambiental',
      descripcion: 'Implementación de prácticas sostenibles en el campus universitario',
      objetivo: 'Reducir la huella de carbono en 30% y obtener certificación ambiental',
      fechaInicio: '2025-03-01',
      fechaFin: '2025-11-30',
      estado: 'en_progreso',
      progreso: 60,
      responsable: 'Ing. María Vásquez',
      facultadesInvolucradas: ['Ingeniería', 'Ciencias'],
      indicadores: [
        { nombre: 'Reducción CO2', valorActual: 18, valorMeta: 30, unidad: '%' },
        { nombre: 'Energía Renovable', valorActual: 25, valorMeta: 50, unidad: '%' },
        { nombre: 'Reciclaje', valorActual: 70, valorMeta: 85, unidad: '%' }
      ],
      prioridad: 'media'
    }
  ];

  const estrategiasFiltradas = estrategias.filter(estrategia => 
    filtroEstado === 'todas' || estrategia.estado === filtroEstado
  );

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'planificada': return 'bg-[var(--santoto-primary)]/10 text-[var(--santoto-primary)] border-[var(--santoto-primary)]/20';
      case 'en_progreso': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'completada': return 'bg-green-100 text-green-700 border-green-200';
      case 'pausada': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Retorna el ícono según el estado de la estrategia
  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'planificada': return <Clock className="w-5 h-5" />;
      case 'en_progreso': return <TrendingUp className="w-5 h-5" />;
      case 'completada': return <CheckCircle className="w-5 h-5" />;
      case 'pausada': return <AlertTriangle className="w-5 h-5" />;
      default: return <Target className="w-5 h-5" />;
    }
  };

  // Calculamos las estadísticas generales
  const totalEstrategias = estrategias.length;
  const estrategiasActivas = estrategias.filter(e => e.estado === 'en_progreso').length;
  const progresoPromedio = Math.round(estrategias.reduce((acc, e) => acc + e.progreso, 0) / estrategias.length);
  const estrategiasCompletadas = estrategias.filter(e => e.estado === 'completada').length;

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
                Estrategias Institucionales
              </h1>
              <p className="text-slate-800 font-medium drop-shadow">
                Planificación y seguimiento de iniciativas estratégicas
              </p>
            </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-[var(--santoto-primary)] text-white rounded-xl hover:bg-[var(--santoto-primary)]/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Nueva Estrategia</span>
          </button>
        </div>
      </div>

      {/* Métricas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--santoto-primary)] to-[var(--santoto-secondary)] rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{totalEstrategias}</p>
            <p className="text-sm text-slate-600">Total Estrategias</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{estrategiasActivas}</p>
            <p className="text-sm text-slate-600">En Progreso</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{progresoPromedio}%</p>
            <p className="text-sm text-slate-600">Progreso Promedio</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{estrategiasCompletadas}</p>
            <p className="text-sm text-slate-600">Completadas</p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {['todas', 'planificada', 'en_progreso', 'completada', 'pausada'].map((estado) => (
            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filtroEstado === estado
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {estado === 'todas' ? 'Todas' : estado.replace('_', ' ').charAt(0).toUpperCase() + estado.replace('_', ' ').slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Estrategias */}
      <div className="space-y-6">
        {estrategiasFiltradas.map((estrategia) => (
          <div key={estrategia.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Header de la Estrategia */}
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    {getEstadoIcon(estrategia.estado)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{estrategia.titulo}</h3>
                    <p className="text-slate-600 mb-3">{estrategia.descripcion}</p>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(estrategia.estado)}`}>
                              {estrategia.estado.replace('_', ' ')}
                            </span>
                      <span className="text-sm text-slate-500">
                              Responsable: {estrategia.responsable}
                            </span>
                      <button
                        onClick={() => setMostrarModal(true)}
                        className="flex items-center space-x-2 px-3 py-1 bg-[var(--santoto-primary)] text-white rounded-lg hover:bg-[var(--santoto-primary)]/90 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span className="text-sm">Nueva</span>
                      </button>
                          </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setEstrategiaEditando(estrategia);
                      setMostrarModal(true);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Contenido de la Estrategia */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Información General */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Objetivo</h4>
                    <p className="text-sm text-slate-600">{estrategia.objetivo}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Cronograma</h4>
                    <div className="text-sm text-slate-600">
                      <p>Inicio: {estrategia.fechaInicio}</p>
                      <p>Fin: {estrategia.fechaFin}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Facultades Involucradas</h4>
                    <div className="flex flex-wrap gap-2">
                      {estrategia.facultadesInvolucradas.map((facultad, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {facultad}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Progreso */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Progreso General</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Completado</span>
                        <span className="text-sm font-medium text-slate-900">{estrategia.progreso}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${estrategia.progreso}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Indicadores */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-slate-900">Indicadores Clave</h4>
                  <div className="space-y-3">
                    {estrategia.indicadores.map((indicador, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-600">{indicador.nombre}</span>
                          <span className="text-xs font-medium text-slate-900">
                            {indicador.valorActual}{indicador.unidad} / {indicador.valorMeta}{indicador.unidad}
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              indicador.valorActual >= indicador.valorMeta ? 'bg-green-500' :
                              indicador.valorActual >= indicador.valorMeta * 0.7 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.min((indicador.valorActual / indicador.valorMeta) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal para Nueva/Editar Estrategia */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {estrategiaEditando ? 'Editar Estrategia' : 'Nueva Estrategia'}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Título de la Estrategia
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ingrese el título de la estrategia"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Descripción
                </label>
                <textarea
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
                  placeholder="Describa la estrategia"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Fecha de Fin
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Prioridad
                </label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="alta">Alta</option>
                  <option value="media">Media</option>
                  <option value="baja">Baja</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button
                onClick={() => {
                  setMostrarModal(false);
                  setEstrategiaEditando(null);
                }}
                className="flex-1 py-2 px-4 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  setMostrarModal(false);
                  setEstrategiaEditando(null);
                }}
                className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
              >
                {estrategiaEditando ? 'Actualizar' : 'Crear'} Estrategia
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}