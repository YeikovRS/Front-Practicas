import { useState } from 'react';
import { Users, Search, Mail, Phone, Calendar, FileText, TrendingUp, Award } from 'lucide-react';

interface Docente {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  departamento: string;
  fechaIngreso: string;
  planesAsignados: number;
  planesCompletados: number;
  calificacionPromedio: number;
  estado: 'activo' | 'inactivo' | 'licencia';
  especialidad: string;
}

export function DocentesFacultad() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroDepartamento, setFiltroDepartamento] = useState<string>('todos');
  const [filtroEstado, setFiltroEstado] = useState<string>('todos');

  const docentes: Docente[] = [
    {
      id: '1',
      nombre: 'Diego Vela',
      email: 'diego.vela@universidad.edu',
      telefono: '+57 300 123 4567',
      departamento: 'Ingeniería de Sistemas',
      fechaIngreso: '2020-03-15',
      planesAsignados: 3,
      planesCompletados: 2,
      calificacionPromedio: 4.5,
      estado: 'activo',
      especialidad: 'Machine Learning'
    },
    {
      id: '2',
      nombre: 'Ana García',
      email: 'ana.garcia@universidad.edu',
      telefono: '+57 301 234 5678',
      departamento: 'Ingeniería de Sistemas',
      fechaIngreso: '2019-08-20',
      planesAsignados: 2,
      planesCompletados: 2,
      calificacionPromedio: 4.8,
      estado: 'activo',
      especialidad: 'Base de Datos'
    },
    {
      id: '3',
      nombre: 'Carlos Rodríguez',
      email: 'carlos.rodriguez@universidad.edu',
      telefono: '+57 302 345 6789',
      departamento: 'Ingeniería Industrial',
      fechaIngreso: '2018-01-10',
      planesAsignados: 4,
      planesCompletados: 3,
      calificacionPromedio: 4.2,
      estado: 'activo',
      especialidad: 'Procesos Industriales'
    },
    {
      id: '4',
      nombre: 'María González',
      email: 'maria.gonzalez@universidad.edu',
      telefono: '+57 303 456 7890',
      departamento: 'Ingeniería Civil',
      fechaIngreso: '2021-09-05',
      planesAsignados: 1,
      planesCompletados: 0,
      calificacionPromedio: 4.0,
      estado: 'licencia',
      especialidad: 'Estructuras'
    }
  ];

  const departamentos = ['todos', 'Ingeniería de Sistemas', 'Ingeniería Industrial', 'Ingeniería Civil', 'Ingeniería Electrónica'];
  const estados = ['todos', 'activo', 'inactivo', 'licencia'];

  const docentesFiltrados = docentes.filter(docente => {
    const coincideBusqueda = docente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                            docente.email.toLowerCase().includes(busqueda.toLowerCase()) ||
                            docente.especialidad.toLowerCase().includes(busqueda.toLowerCase());
    const coincideDepartamento = filtroDepartamento === 'todos' || docente.departamento === filtroDepartamento;
    const coincideEstado = filtroEstado === 'todos' || docente.estado === filtroEstado;
    
    return coincideBusqueda && coincideDepartamento && coincideEstado;
  });

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'activo': return 'bg-green-100 text-green-700 border-green-200';
      case 'inactivo': return 'bg-red-100 text-red-700 border-red-200';
      case 'licencia': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const calcularEficiencia = (completados: number, asignados: number) => {
    if (asignados === 0) return 0;
    return Math.round((completados / asignados) * 100);
  };

  // Estadísticas generales
  const totalDocentes = docentes.length;
  const docentesActivos = docentes.filter(d => d.estado === 'activo').length;
  const promedioCalificacion = docentes.reduce((acc, d) => acc + d.calificacionPromedio, 0) / docentes.length;
  const totalPlanes = docentes.reduce((acc, d) => acc + d.planesAsignados, 0);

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
            Docentes de la Facultad
          </h1>
          <p className="text-slate-800 font-medium drop-shadow">
            Gestión y seguimiento del cuerpo docente de Ingeniería
          </p>
        </div>

      {/* Estadísticas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{totalDocentes}</p>
            <p className="text-sm text-slate-600">Total Docentes</p>
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{docentesActivos}</p>
            <p className="text-sm text-slate-600">Docentes Activos</p>
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{promedioCalificacion.toFixed(1)}</p>
            <p className="text-sm text-slate-600">Calificación Promedio</p>
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{totalPlanes}</p>
            <p className="text-sm text-slate-600">Planes Asignados</p>
          </div>
        </div>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar docentes..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-12 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={filtroDepartamento}
            onChange={(e) => setFiltroDepartamento(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {departamentos.map(dept => (
              <option key={dept} value={dept}>
                {dept === 'todos' ? 'Todos los departamentos' : dept}
              </option>
            ))}
          </select>
          
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {estados.map(estado => (
              <option key={estado} value={estado}>
                {estado === 'todos' ? 'Todos los estados' : estado.charAt(0).toUpperCase() + estado.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista de Docentes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {docentesFiltrados.map((docente) => (
          <div key={docente.id} className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {docente.nombre.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{docente.nombre}</h3>
                  <p className="text-sm text-slate-600">{docente.especialidad}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mt-2 ${getEstadoColor(docente.estado)}`}>
                    {docente.estado}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  <Award className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-slate-900">{docente.calificacionPromedio}</span>
                </div>
                <p className="text-xs text-slate-500">Calificación</p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Mail className="w-4 h-4" />
                <span>{docente.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                <span>{docente.telefono}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>Ingreso: {docente.fechaIngreso}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-bold text-slate-900">{docente.planesAsignados}</p>
                  <p className="text-xs text-slate-600">Asignados</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-green-600">{docente.planesCompletados}</p>
                  <p className="text-xs text-slate-600">Completados</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-600">
                    {calcularEficiencia(docente.planesCompletados, docente.planesAsignados)}%
                  </p>
                  <p className="text-xs text-slate-600">Eficiencia</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}