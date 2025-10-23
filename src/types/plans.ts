export interface Plan {
  id: string;
  espacioAcademico: string;
  docente: string;
  docenteId: string;
  facultad: string;
  departamento: string;
  motivo: string;
  descripcion: string;
  fechaAsignacion: string;
  fechaLimite: string;
  estado: 'borrador' | 'pendiente_decano' | 'aprobado_decano' | 'rechazado_decano' | 'pendiente_docente' | 'aceptado_docente' | 'rechazado_docente' | 'en_progreso' | 'completado';
  prioridad: 'alta' | 'media' | 'baja';
  asignadoPor: string; // Director que asignó
  observacionesDirector?: string;
  observacionesDecano?: string;
  observacionesDocente?: string;
  evidencias: Evidencia[];
  progreso: number;
  fechaCreacion: string;
  fechaUltimaModificacion: string;
}

export interface Evidencia {
  id: string;
  planId: string;
  nombre: string;
  tipo: string;
  tamaño: number;
  fechaSubida: string;
  url: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
}

export interface MotivoMejoramiento {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}