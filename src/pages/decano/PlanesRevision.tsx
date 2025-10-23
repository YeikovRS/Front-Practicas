import { useState } from 'react';
import { FileText, CheckCircle, XCircle, MessageSquare, Calendar, Eye, Edit3 } from 'lucide-react';

interface Plan {
  id: string;
  docente: string;
  espacioAcademico: string;
  facultad: string;
  departamento: string;
  motivo: string;
  descripcion: string;
  fechaAsignacion: string;
  fechaLimite: string;
  estado: 'pendiente_decano' | 'aprobado_decano' | 'rechazado_decano' | 'modificado_decano';
  prioridad: 'alta' | 'media' | 'baja';
  asignadoPor: string;
  observacionesDirector?: string;
  progreso: number;
}

export function PlanesRevision() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [decision, setDecision] = useState<'aprobar' | 'rechazar' | 'modificar' | null>(null);
  const [sugerencias, setSugerencias] = useState('');
  const [modificaciones, setModificaciones] = useState({
    descripcion: '',
    fechaLimite: '',
    observaciones: ''
  });
  const [filtroEstado, setFiltroEstado] = useState<string>('todos');

  const planes: Plan[] = [
    {
      id: '1',
      docente: 'Diego Vela',
      espacioAcademico: 'Machine Learning',
      facultad: 'Ingeniería',
      departamento: 'Ingeniería de Sistemas',
      motivo: 'Evaluación Cualitativa (comentarios)',
      descripcion: 'Implementar metodologías activas para mejorar la comprensión de algoritmos de machine learning, incluyendo proyectos prácticos y casos de estudio reales.',
      fechaAsignacion: '15 de Enero, 2025',
      fechaLimite: '15 de Marzo, 2025',
      estado: 'pendiente_decano',
      prioridad: 'alta',
      asignadoPor: 'Dra. Ana Martínez',
      observacionesDirector: 'Es importante mejorar los resultados de evaluación estudiantil en esta materia.',
      progreso: 0
    },
    {
      id: '2',
      docente: 'Ana García',
      espacioAcademico: 'Base de Datos',
      facultad: 'Ingeniería',
      departamento: 'Ingeniería de Sistemas',
      motivo: 'Actualización Curricular',
      descripcion: 'Actualizar el contenido curricular para incluir tecnologías NoSQL modernas y bases de datos en la nube.',
      fechaAsignacion: '10 de Enero, 2025',
      fechaLimite: '10 de Marzo, 2025',
      estado: 'aprobado_decano',
      prioridad: 'media',
      asignadoPor: 'Dra. Ana Martínez',
      progreso: 25
    },
    {
      id: '3',
      docente: 'Carlos Rodríguez',
      espacioAcademico: 'Algoritmos',
      facultad: 'Ingeniería',
      departamento: 'Matemáticas',
      motivo: 'Mejora en Metodología',
      descripcion: 'Implementar metodologías activas para la enseñanza de estructuras de datos y algoritmos.',
      fechaAsignacion: '5 de Enero, 2025',
      fechaLimite: '5 de Marzo, 2025',
      estado: 'rechazado_decano',
      prioridad: 'baja',
      asignadoPor: 'Dra. Ana Martínez',
      progreso: 0
    }
  ];

  const planesFiltrados = planes.filter(plan => 
    filtroEstado === 'todos' || plan.estado === filtroEstado
  );

  const handleDecision = () => {
    if (selectedPlan && decision) {
      if (decision === 'modificar') {
        console.log('Modificando plan:', selectedPlan.id, 'Modificaciones:', modificaciones);
      } else {
        console.log('Decisión:', decision, 'Plan:', selectedPlan.id, 'Sugerencias:', sugerencias);
      }
      // Aquí iría la lógica para enviar la decisión
      setSelectedPlan(null);
      setDecision(null);
      setSugerencias('');
      setModificaciones({ descripcion: '', fechaLimite: '', observaciones: '' });
    }
  };


  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'pendiente_decano': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'aprobado_decano': return 'bg-green-100 text-green-700 border-green-200';
      case 'rechazado_decano': return 'bg-red-100 text-red-700 border-red-200';
      case 'modificado_decano': return 'bg-blue-100 text-blue-700 border-blue-200';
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

  return (
    <div 
      className="min-h-screen py-8"
      style={{
        backgroundImage: 'url(https://cloudfront-us-east-1.images.arcpublishing.com/semana/PRDAWGU7ONHY5BQOLCXLVZZPIA.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">
            Revisión de Planes de Mejoramiento
          </h1>
          <p className="text-slate-800 font-medium drop-shadow">
            Revisa, aprueba o rechaza los planes de mejoramiento de tu facultad
          </p>
        </div>

      {/* Filtros */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {['todos', 'pendiente_decano', 'aprobado_decano', 'rechazado_decano', 'modificado_decano'].map((estado) => (
            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filtroEstado === estado
                  ? 'bg-[var(--santoto-primary)] text-white shadow-lg'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {estado === 'todos' ? 'Todos' : estado.replace('_', ' ').replace('decano', '').trim().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Planes */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {planesFiltrados.map((plan) => (
              <div
                key={plan.id}
                className={`backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 transition-all duration-200 cursor-pointer hover:shadow-xl ${
                  selectedPlan?.id === plan.id ? 'border-blue-300 ring-2 ring-blue-100' : 'border-white/40'
                }`}
                onClick={() => setSelectedPlan(plan)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {plan.espacioAcademico}
                      </h3>
                      <p className="text-sm text-slate-600">
                        Docente: {plan.docente} • {plan.departamento}
                      </p>
                      <p className="text-xs text-slate-500">
                        Asignado por: {plan.asignadoPor}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(plan.estado)}`}>
                      {plan.estado.replace('_', ' ').replace('decano', '').trim().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPrioridadColor(plan.prioridad)}`}>
                      {plan.prioridad.charAt(0).toUpperCase() + plan.prioridad.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-sm text-slate-700">
                    <span className="font-medium">Motivo:</span> {plan.motivo}
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {plan.descripcion}
                  </p>
                  {plan.observacionesDirector && (
                    <div className="p-3 bg-[var(--santoto-primary)]/10 rounded-lg border border-[var(--santoto-primary)]/20">
                      <p className="text-xs font-medium text-[var(--santoto-primary)] mb-1">Observaciones del Director:</p>
                      <p className="text-xs text-[var(--santoto-primary)]/90">{plan.observacionesDirector}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Límite: {plan.fechaLimite}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>Ver detalles</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel de Revisión */}
        <div className="lg:col-span-1">
          {selectedPlan ? (
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40 sticky top-8">
              <div className="p-6 border-b border-white/30">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Revisar Plan
                </h3>
                <p className="text-sm text-slate-600">
                  {selectedPlan.espacioAcademico} - {selectedPlan.docente}
                </p>
              </div>

              <div className="p-6 space-y-6">
                {/* Información del Plan */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Descripción
                    </label>
                    <p className="text-sm text-slate-600 p-3 bg-slate-50 rounded-lg">
                      {selectedPlan.descripcion}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Asignado
                      </label>
                      <p className="text-sm text-slate-600">{selectedPlan.fechaAsignacion}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Límite
                      </label>
                      <p className="text-sm text-slate-600">{selectedPlan.fechaLimite}</p>
                    </div>
                  </div>
                </div>
                  {selectedPlan.observacionesDirector && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Observaciones del Director
                      </label>
                      <p className="text-sm text-slate-600 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        {selectedPlan.observacionesDirector}
                      </p>
                    </div>
                  )}

                {/* Decisión */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Decisión
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setDecision('aprobar')}
                      className={`flex items-center justify-center space-x-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                        decision === 'aprobar'
                          ? 'bg-green-100 text-green-700 border-2 border-green-300'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-green-50'
                      }`}
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Aprobar</span>
                    </button>
                    
                    <button
                      onClick={() => setDecision('modificar')}
                      className={`flex items-center justify-center space-x-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                        decision === 'modificar'
                          ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-blue-50'
                      }`}
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Modificar</span>
                    </button>
                    
                    <button
                      onClick={() => setDecision('rechazar')}
                      className={`flex items-center justify-center space-x-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                        decision === 'rechazar'
                          ? 'bg-red-100 text-red-700 border-2 border-red-300'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-red-50'
                      }`}
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Rechazar</span>
                    </button>
                  </div>
                </div>

                {/* Modificaciones (solo si se selecciona modificar) */}
                {decision === 'modificar' && (
                  <div className="space-y-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <h4 className="text-sm font-semibold text-blue-900">Modificaciones Propuestas</h4>
                    
                    <div>
                      <label className="block text-xs font-medium text-blue-800 mb-1">
                        Nueva Descripción
                      </label>
                      <textarea
                        value={modificaciones.descripcion}
                        onChange={(e) => setModificaciones({...modificaciones, descripcion: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
                        placeholder="Descripción modificada del plan..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-blue-800 mb-1">
                        Nueva Fecha Límite
                      </label>
                      <input
                        type="date"
                        value={modificaciones.fechaLimite}
                        onChange={(e) => setModificaciones({...modificaciones, fechaLimite: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Sugerencias */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {decision === 'modificar' ? 'Justificación de Modificaciones' : 'Sugerencias y Comentarios'}
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute top-3 left-3 w-5 h-5 text-slate-400" />
                    <textarea
                      value={sugerencias}
                      onChange={(e) => setSugerencias(e.target.value)}
                      placeholder={decision === 'modificar' ? 'Explica las razones de las modificaciones...' : 'Agrega tus sugerencias para mejorar el plan...'}
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-32 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Botón de Envío */}
                <button
                  onClick={handleDecision}
                  disabled={!decision}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {decision === 'modificar' ? 'Enviar Modificaciones' : 'Enviar Decisión'}
                </button>
              </div>
            </div>
          ) : (
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40 p-8 text-center">
              <div className="w-16 h-16 bg-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <Edit3 className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                Selecciona un Plan
              </h3>
              <p className="text-slate-600">
                Haz clic en un plan de la lista para revisarlo y tomar una decisión
              </p>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}