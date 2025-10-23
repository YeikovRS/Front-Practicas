// ...existing code...
import { Link } from 'react-router-dom';
import { FileText, Upload, Clock, CheckCircle, AlertCircle, Calendar, TrendingUp } from 'lucide-react';

export function DocenteDashboard() {
  const stats = [
    { label: 'Planes Asignados', value: '3', icon: FileText, color: 'santoto' },
    { label: 'Evidencias Subidas', value: '2', icon: Upload, color: 'green' },
    { label: 'En Progreso', value: '1', icon: Clock, color: 'yellow' },
    { label: 'Completados', value: '2', icon: CheckCircle, color: 'emerald' },
  ];

  const recentActivities = [
    { action: 'Plan de mejoramiento asignado', subject: 'Machine Learning', time: '2 horas', status: 'new' },
    { action: 'Evidencia subida', subject: 'Algoritmos Avanzados', time: '1 día', status: 'completed' },
    { action: 'Comentario recibido', subject: 'Base de Datos', time: '2 días', status: 'pending' },
  ];

  const upcomingDeadlines = [
    { subject: 'Machine Learning', deadline: '15 Mar 2025', status: 'urgent' },
    { subject: 'Algoritmos Avanzados', deadline: '22 Mar 2025', status: 'normal' },
  ];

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">
            Panel del Docente
          </h1>
          <p className="text-slate-800 font-medium drop-shadow">
            Gestiona tus planes de mejoramiento y evidencias de manera eficiente
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              santoto: 'from-blue-600 to-blue-700',
              green: 'from-emerald-600 to-emerald-700',
              yellow: 'from-amber-600 to-amber-700',
              emerald: 'from-teal-600 to-teal-700',
            };

            return (
              <div key={index} className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--santoto-primary)] mb-1">{stat.value}</p>
                  <p className="text-sm text-slate-700 font-medium">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link 
                to="/planes-docentes"
                className="group backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[var(--santoto-primary)] transition-colors">
                    Planes de Mejoramiento
                  </h3>
                  <p className="text-slate-600 text-sm">Gestiona tus planes asignados</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">1 plan pendiente</span>
                <div className="w-2 h-2 bg-[var(--santoto-primary)] rounded-full group-hover:w-4 transition-all duration-300"></div>
              </div>
            </Link>

              <Link 
                to="/evidencias-docentes"
                className="group backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-lg border-2 border-white/40 hover:shadow-xl hover:bg-white/70 transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <Upload className="w-7 h-7 text-white" />
                  </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-green-700 transition-colors">
                    Subir Evidencias
                  </h3>
                  <p className="text-slate-600 text-sm">Carga documentos y archivos</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">1 evidencia pendiente</span>
                <div className="w-2 h-2 bg-green-500 rounded-full group-hover:w-4 transition-all duration-300"></div>
              </div>
            </Link>
          </div>

            {/* Recent Activity */}
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40">
              <div className="p-6 border-b border-white/30">
                <h2 className="text-lg font-semibold text-[var(--santoto-primary)]">Actividad Reciente</h2>
              </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-white/40 transition-colors duration-200">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.status === 'new' ? 'bg-blue-600/20 text-blue-700' :
                            activity.status === 'completed' ? 'bg-emerald-600/20 text-emerald-700' :
                            'bg-amber-600/20 text-amber-700'
                          }`}>
                      {activity.status === 'new' ? <AlertCircle className="w-5 h-5" /> :
                       activity.status === 'completed' ? <CheckCircle className="w-5 h-5" /> :
                       <Clock className="w-5 h-5" />}
                    </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                        <p className="text-sm text-slate-700">{activity.subject}</p>
                      </div>
                      <span className="text-xs text-slate-600 font-medium">hace {activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <div className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40">
              <div className="p-6 border-b border-white/30">
                <h3 className="text-lg font-semibold text-[var(--santoto-primary)]">Próximas Fechas Límite</h3>
              </div>
            <div className="p-6">
              <div className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-white/40">
                      <Calendar className={`w-5 h-5 ${deadline.status === 'urgent' ? 'text-rose-600' : 'text-blue-600'}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{deadline.subject}</p>
                      <p className={`text-xs ${deadline.status === 'urgent' ? 'text-red-600' : 'text-slate-600'}`}>
                        {deadline.deadline}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Quick Tips */}
            <div className="backdrop-blur-md bg-gradient-to-br from-indigo-600/30 to-indigo-700/30 rounded-2xl p-6 border-2 border-white/40 shadow-lg">
              <h3 className="text-lg font-semibold text-indigo-900 mb-4 drop-shadow">Consejos Rápidos</h3>
              <ul className="text-sm text-slate-800 font-medium space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Revisa regularmente tus planes asignados</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Sube evidencias antes de las fechas límite</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Mantén comunicación con tu coordinador</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}