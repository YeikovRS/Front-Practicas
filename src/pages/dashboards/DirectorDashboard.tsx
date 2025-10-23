// ...existing code...
import { Building2, Users, FileText, Award, Target, BarChart3, Calendar } from 'lucide-react';

export function DirectorDashboard() {
  const institutionalStats = [
    { label: 'Total Facultades', value: '8', icon: Building2, color: 'blue', change: '+0%' },
    { label: 'Docentes Universidad', value: '245', icon: Users, color: 'green', change: '+12' },
    { label: 'Planes Institucionales', value: '89', icon: FileText, color: 'purple', change: '+15' },
    { label: 'Índice de Calidad', value: '4.3', icon: Award, color: 'yellow', change: '+0.2' },
  ];

  const facultyOverview = [
    { name: 'Ingeniería', docentes: 45, planes: 23, cumplimiento: 92, calidad: 4.5 },
    { name: 'Ciencias', docentes: 38, planes: 18, cumplimiento: 88, calidad: 4.2 },
    { name: 'Humanidades', docentes: 42, planes: 20, cumplimiento: 85, calidad: 4.1 },
    { name: 'Economía', docentes: 35, planes: 16, cumplimiento: 90, calidad: 4.3 },
    { name: 'Derecho', docentes: 28, planes: 12, cumplimiento: 94, calidad: 4.6 },
  ];

  const strategicGoals = [
    { goal: 'Mejorar índice de calidad institucional', progress: 78, target: '4.5/5.0' },
    { goal: 'Incrementar participación docente', progress: 92, target: '95%' },
    { goal: 'Reducir tiempo de respuesta', progress: 65, target: '< 5 días' },
  ];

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
          <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">
            Panel del Director Académico
          </h1>
          <p className="text-slate-800 font-medium drop-shadow">
            Visión estratégica y supervisión institucional
          </p>
        </div>

        {/* Institutional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {institutionalStats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              blue: 'from-blue-600 to-blue-700',
              green: 'from-emerald-600 to-emerald-700',
              purple: 'from-purple-600 to-purple-700',
              yellow: 'from-amber-600 to-amber-700',
            };

            return (
              <div key={index} className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--santoto-primary)] mb-1">{stat.value}</p>
                <p className="text-sm text-slate-700 font-medium">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Faculty Performance */}
          <div className="lg:col-span-2 space-y-8">
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40">
              <div className="p-6 border-b border-white/30">
                <div className="flex items-center space-x-3">
                  <Building2 className="w-6 h-6 text-[var(--santoto-primary)]" />
                  <h2 className="text-lg font-semibold text-[var(--santoto-primary)]">Rendimiento por Facultad</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  {facultyOverview.map((faculty, index) => (
                    <div key={index} className="p-4 bg-white/40 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">{faculty.name}</h3>
                        <p className="text-xs text-slate-600">
                          {faculty.docentes} docentes • {faculty.planes} planes • Calidad: {faculty.calidad}/5.0
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-slate-900">{faculty.cumplimiento}%</p>
                        <p className="text-xs text-slate-600">cumplimiento</p>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          faculty.cumplimiento >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                          faculty.cumplimiento >= 80 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                          'bg-gradient-to-r from-red-500 to-red-600'
                        }`}
                        style={{ width: `${faculty.cumplimiento}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Strategic Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button className="group backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300 text-left">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-600 to-rose-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Reportes Ejecutivos</h3>
              <p className="text-sm text-slate-600">Análisis institucional completo</p>
              </button>

              <button className="group backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300 text-left">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Metas Estratégicas</h3>
              <p className="text-sm text-slate-600">Definir objetivos institucionales</p>
            </button>
          </div>
        </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Strategic Goals */}
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40">
              <div className="p-6 border-b border-white/30">
                <h3 className="text-lg font-semibold text-[var(--santoto-primary)]">Metas Estratégicas 2025</h3>
              </div>
            <div className="p-6">
              <div className="space-y-6">
                {strategicGoals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-slate-900 leading-tight">{goal.goal}</p>
                      <span className="text-xs text-slate-500 ml-2">{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-600">Meta: {goal.target}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Upcoming Events */}
            <div className="backdrop-blur-md bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-2xl p-6 border-2 border-white/40 shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-6 h-6 text-indigo-700" />
                <h3 className="text-lg font-semibold text-indigo-900 drop-shadow">Próximos Eventos</h3>
              </div>
            <div className="space-y-3">
              <div className="p-3 bg-white/60 rounded-xl">
                <p className="text-sm font-medium text-indigo-900">Consejo Académico</p>
                <p className="text-xs text-indigo-700">Mañana, 10:00 AM</p>
              </div>
              <div className="p-3 bg-white/60 rounded-xl">
                <p className="text-sm font-medium text-indigo-900">Revisión Trimestral</p>
                <p className="text-xs text-indigo-700">Viernes, 2:00 PM</p>
              </div>
            </div>
          </div>

            {/* Quick Stats */}
            <div className="backdrop-blur-md bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-2xl p-6 border-2 border-white/40 shadow-lg">
              <h3 className="text-lg font-semibold text-green-900 mb-4 drop-shadow">Indicadores Clave</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-800 font-medium">Satisfacción Docente</span>
                  <span className="text-sm font-semibold text-green-900">4.1/5.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-800 font-medium">Tiempo Promedio</span>
                  <span className="text-sm font-semibold text-green-900">6.2 días</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-800 font-medium">Eficiencia Global</span>
                  <span className="text-sm font-semibold text-green-900">89%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}