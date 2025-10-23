import { useState } from 'react';
import { CheckCircle, XCircle, MessageSquare, Calendar, User, FileText, Clock } from 'lucide-react';

export function PlansAssignment() {
  const [acceptance, setAcceptance] = useState<boolean | null>(null);
  const [observations, setObservations] = useState('');

  const planData = {
    id: '1',
    espacioAcademico: 'Machine Learning',
    motivo: 'Evaluación Cualitativa (comentarios)',
    descripcion: 'Implementar metodologías activas para mejorar la comprensión de algoritmos de machine learning, incluyendo proyectos prácticos y casos de estudio reales.',
    fechaAsignacion: '15 de Enero, 2025',
    fechaLimite: '15 de Marzo, 2025',
    coordinador: 'Dr. María González',
    estado: 'pendiente_docente',
    observacionesDirector: 'Es importante mejorar los resultados de evaluación estudiantil en esta materia.',
    observacionesDecano: 'El plan está bien estructurado. Se sugiere incluir más ejemplos prácticos.',
    prioridad: 'alta'
  };

  const handleAcceptance = (accepted: boolean) => {
    setAcceptance(accepted);
  };

  const handleSubmit = () => {
    if (acceptance !== null) {
      console.log('Plan response:', { acceptance, observations });
      // Aquí iría la lógica para enviar la respuesta
    }
  };

  return (
    <div 
      className="min-h-screen py-8"
      style={{
        backgroundImage: 'url(https://revistaaxxis.com.co/wp-content/uploads/2019/07/Santo-tomas-slidehome2-768x417.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">Planes de Mejoramiento</h1>
          <p className="text-slate-800 font-medium drop-shadow">Revisa y gestiona los planes asignados</p>
        </div>

        {/* Plan Card */}
        <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40 overflow-hidden">
          {/* Plan Header */}
          <div className="backdrop-blur-sm bg-gradient-to-r from-[var(--santoto-primary)]/20 to-blue-500/20 p-6 border-b border-white/30">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Espacio Académico: {planData.espacioAcademico}
              </h2>
              <div className="flex items-center space-x-4 text-sm text-slate-600">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Asignado: {planData.fechaAsignacion}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>Coordinador: {planData.coordinador}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                planData.prioridad === 'alta' ? 'bg-red-100 text-red-700' :
                planData.prioridad === 'media' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                Prioridad {planData.prioridad}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                Pendiente Revisión
              </span>
            </div>
          </div>
        </div>

          {/* Plan Content */}
          <div className="p-6">
            {/* Contenido del Plan */}
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-2">
                  Motivo del Plan
                </label>
                <div className="p-4 bg-white/40 rounded-xl border border-white/50">
                <p className="text-slate-800">{planData.motivo}</p>
              </div>
            </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-2">
                  Descripción del Plan
                </label>
                <div className="p-4 bg-white/40 rounded-xl border border-white/50">
                <p className="text-slate-800">{planData.descripcion}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Fecha Límite
                </label>
                <div className="p-3 bg-red-50 rounded-xl border border-red-200 flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-red-600" />
                  <p className="text-red-800 font-medium">{planData.fechaLimite}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Estado Actual
                </label>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <p className="text-blue-800 font-medium">Pendiente de Revisión</p>
                </div>
              </div>
            </div>

            {/* Observaciones del Director */}
            {planData.observacionesDirector && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Observaciones del Director Académico
                </label>
                  <div className="bg-gradient-to-r from-[var(--santoto-primary)]/10 to-[var(--santoto-primary)]/6 p-6 border-b border-slate-200/50">
                  <p className="text-indigo-800">{planData.observacionesDirector}</p>
                </div>
              </div>
            )}

            {/* Observaciones del Decano */}
            {planData.observacionesDecano && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Observaciones del Decano
                </label>
                <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <p className="text-purple-800">{planData.observacionesDecano}</p>
                </div>
              </div>
            )}
          </div>

          {/* Solo mostrar opciones de aceptación si el plan está aprobado por ambas partes */}
          {planData.estado === 'pendiente_docente' && (
            <div className="border-t border-slate-200/50 pt-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                ¿Acepta el plan asignado?
              </h3>

              <div className="flex items-center space-x-4 mb-6">
                <button
                  onClick={() => handleAcceptance(true)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    acceptance === true
                      ? 'bg-green-100 text-green-700 border-2 border-green-300 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-green-50 hover:text-green-600'
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Sí, acepto</span>
                </button>

                <button
                  onClick={() => handleAcceptance(false)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    acceptance === false
                      ? 'bg-red-100 text-red-700 border-2 border-red-300 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  <XCircle className="w-5 h-5" />
                  <span>No, requiere cambios</span>
                </button>
              </div>

              {/* Observations */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Observaciones
                </label>
                <div className="relative">
                  <MessageSquare className="absolute top-3 left-3 w-5 h-5 text-slate-400" />
                  <textarea
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    placeholder="Agrega tus comentarios u observaciones..."
                    className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent resize-none h-32 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={acceptance === null}
                className="w-full sm:w-auto px-8 py-3 bg-[var(--santoto-primary)] text-white font-medium rounded-xl hover:bg-[var(--santoto-primary)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Enviar Respuesta
              </button>
            </div>
          )}

          {/* Mensaje si el plan no está listo para revisión */}
          {planData.estado !== 'pendiente_docente' && (
            <div className="border-t border-slate-200/50 pt-6">
              <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <p className="text-yellow-800 font-medium">
                    Este plan está pendiente de aprobación por parte del Director Académico y/o Decano.
                  </p>
                </div>
                <p className="text-yellow-700 text-sm mt-2">
                  Podrás revisar y aceptar el plan una vez que sea aprobado por ambas instancias.
                </p>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}