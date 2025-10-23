import React, { useState } from 'react';
import { Plus, FileText, Save, X } from 'lucide-react';

// Info básica del docente
interface DocenteInfo {
  id: string;
  nombre: string;
  email: string;
  facultad: string;
  departamento: string;
}

// Razones por las que se crea un plan de mejoramiento
interface MotivoMejoramiento {
  id: string;
  nombre: string;
  descripcion: string;
}

export function AsignacionPlanes() {
  const [mostrarModal, setMostrarModal] = useState(false);
  
  // Formulario para crear un nuevo plan
  const [formData, setFormData] = useState({
    docenteId: '',
    espacioAcademico: '',
    motivo: '',
    descripcion: '',
    fechaLimite: '',
    prioridad: 'media' as 'alta' | 'media' | 'baja',
    observaciones: ''
  });

  const docentes: DocenteInfo[] = [
    {
      id: '1',
      nombre: 'Diego Vela',
      email: 'diego.vela@universidad.edu',
      facultad: 'Ingeniería',
      departamento: 'Sistemas'
    },
    {
      id: '2',
      nombre: 'Ana García',
      email: 'ana.garcia@universidad.edu',
      facultad: 'Ciencias',
      departamento: 'Matemáticas'
    },
    {
      id: '3',
      nombre: 'Carlos Rodríguez',
      email: 'carlos.rodriguez@universidad.edu',
      facultad: 'Humanidades',
      departamento: 'Historia'
    }
  ];

  const motivosMejoramiento: MotivoMejoramiento[] = [
    {
      id: '1',
      nombre: 'Evaluación Cualitativa (comentarios)',
      descripcion: 'Mejoras basadas en comentarios de evaluaciones estudiantiles'
    },
    {
      id: '2',
      nombre: 'Actualización Curricular',
      descripcion: 'Necesidad de actualizar contenidos del programa académico'
    },
    {
      id: '3',
      nombre: 'Metodología de Enseñanza',
      descripcion: 'Implementación de nuevas metodologías pedagógicas'
    },
    {
      id: '4',
      nombre: 'Recursos Didácticos',
      descripcion: 'Mejora en el uso de recursos y materiales didácticos'
    },
    {
      id: '5',
      nombre: 'Evaluación y Retroalimentación',
      descripcion: 'Optimización de procesos de evaluación estudiantil'
    }
  ];

  const planesAsignados = [
    {
      id: '1',
      docente: 'Diego Vela',
      espacioAcademico: 'Machine Learning',
      facultad: 'Ingeniería',
      motivo: 'Evaluación Cualitativa (comentarios)',
      estado: 'pendiente_decano',
      fechaAsignacion: '2025-01-20',
      prioridad: 'alta'
    },
    {
      id: '2',
      docente: 'Ana García',
      espacioAcademico: 'Cálculo Diferencial',
      facultad: 'Ciencias',
      motivo: 'Metodología de Enseñanza',
      estado: 'aprobado_decano',
      fechaAsignacion: '2025-01-18',
      prioridad: 'media'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Asignando plan:', formData);
    // Aquí iría la lógica para crear el plan
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      docenteId: '',
      espacioAcademico: '',
      motivo: '',
      descripcion: '',
      fechaLimite: '',
      prioridad: 'media',
      observaciones: ''
    });
    setMostrarModal(false);
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'pendiente_decano': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'aprobado_decano': return 'bg-green-100 text-green-700 border-green-200';
      case 'rechazado_decano': return 'bg-red-100 text-red-700 border-red-200';
      case 'pendiente_docente': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'en_progreso': return 'bg-purple-100 text-purple-700 border-purple-200';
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
                Asignación de Planes de Mejoramiento
              </h1>
              <p className="text-slate-800 font-medium drop-shadow">
                Crear y asignar planes de mejoramiento a los docentes
              </p>
            </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Nuevo Plan</span>
          </button>
        </div>
      </div>

      {/* Planes Asignados */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Planes Asignados Recientemente</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {planesAsignados.map((plan) => (
              <div key={plan.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{plan.espacioAcademico}</h3>
                    <p className="text-sm text-slate-600">{plan.docente} • {plan.facultad}</p>
                    <p className="text-xs text-slate-500">{plan.motivo}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPrioridadColor(plan.prioridad)}`}>
                    {plan.prioridad}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(plan.estado)}`}>
                    {plan.estado.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-500">{plan.fechaAsignacion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Asignación */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Asignar Nuevo Plan de Mejoramiento</h2>
              <button
                onClick={resetForm}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selección de Docente */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Docente
                </label>
                <select
                  value={formData.docenteId}
                  onChange={(e) => setFormData({...formData, docenteId: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Seleccionar docente...</option>
                  {docentes.map((docente) => (
                    <option key={docente.id} value={docente.id}>
                      {docente.nombre} - {docente.facultad} ({docente.departamento})
                    </option>
                  ))}
                </select>
              </div>

              {/* Espacio Académico */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Espacio Académico
                </label>
                <input
                  type="text"
                  value={formData.espacioAcademico}
                  onChange={(e) => setFormData({...formData, espacioAcademico: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Nombre del espacio académico"
                  required
                />
              </div>

              {/* Motivo del Plan */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Motivo del Plan de Mejoramiento
                </label>
                <select
                  value={formData.motivo}
                  onChange={(e) => setFormData({...formData, motivo: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Seleccionar motivo...</option>
                  {motivosMejoramiento.map((motivo) => (
                    <option key={motivo.id} value={motivo.nombre}>
                      {motivo.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Descripción del Plan
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent h-32 resize-none"
                  placeholder="Describe los objetivos y alcance del plan de mejoramiento..."
                  required
                />
              </div>

              {/* Fecha Límite y Prioridad */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Fecha Límite
                  </label>
                  <input
                    type="date"
                    value={formData.fechaLimite}
                    onChange={(e) => setFormData({...formData, fechaLimite: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Prioridad
                  </label>
                  <select
                    value={formData.prioridad}
                    onChange={(e) => setFormData({...formData, prioridad: e.target.value as 'alta' | 'media' | 'baja'})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
              </div>

              {/* Observaciones */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Observaciones Adicionales
                </label>
                <textarea
                  value={formData.observaciones}
                  onChange={(e) => setFormData({...formData, observaciones: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent h-24 resize-none"
                  placeholder="Observaciones o instrucciones adicionales..."
                />
              </div>

              {/* Botones */}
              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 px-4 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Asignar Plan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}