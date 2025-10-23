// ...existing code...
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { GraduationCap, LogOut, User, Shield, Crown, Building2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [logoOk, setLogoOk] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Detecta cuando el usuario hace scroll para oscurecer el header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  // Retorna el ícono según el rol del usuario
  const getRoleIcon = () => {
    switch (user?.role) {
      case 'admin': return <Shield className="w-4 h-4 text-white" />;
      case 'decano': return <Crown className="w-4 h-4 text-white" />;
      case 'director_academico': return <Building2 className="w-4 h-4 text-white" />;
      default: return <User className="w-4 h-4 text-white" />;
    }
  };

  // Retorna el nombre del rol en español
  const getRoleLabel = () => {
    switch (user?.role) {
      case 'admin': return 'Administrador';
      case 'decano': return 'Decano';
      case 'director_academico': return 'Director Académico';
      default: return 'Docente';
    }
  };

  // Genera los links de navegación según el rol del usuario
  const getNavItems = () => {
    const baseItems = [
      { path: '/', label: 'Dashboard' }
    ];

    switch (user?.role) {
      case 'docente':
        return [
          ...baseItems,
          { path: '/planes-docentes', label: 'Mis Planes' },
          { path: '/evidencias-docentes', label: 'Evidencias' }
        ];
      case 'admin':
        return [
          ...baseItems,
          { path: '/admin/usuarios', label: 'Usuarios' },
          { path: '/admin/facultades', label: 'Facultades' },
          { path: '/admin/reportes', label: 'Reportes' }
        ];
      case 'decano':
        return [
          ...baseItems,
          { path: '/decano/planes', label: 'Revisar Planes' },
          { path: '/decano/docentes', label: 'Docentes' },
          { path: '/decano/reportes', label: 'Reportes' }
        ];
      case 'director_academico':
        return [
          ...baseItems,
          { path: '/director/asignacion', label: 'Asignar Planes' },
          { path: '/director/seguimiento', label: 'Seguimiento' },
          { path: '/director/metricas', label: 'Métricas' },
          { path: '/director/estrategia', label: 'Estrategia' }
        ];
      default:
        return baseItems;
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-900/90 backdrop-blur-md border-b border-white/10 shadow-xl' 
        : 'bg-white/20 backdrop-blur-sm border-b border-white/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            {/* Logo - no container, show image large and clean */}
            {logoOk ? (
              <img
                src="/src/assets/Logo-Usta.png"
                alt="Santoto Tunja"
                className="h-20 object-contain"
                style={{ width: 'auto' }}
                onError={() => setLogoOk(false)}
                onLoad={() => setLogoOk(true)}
              />
            ) : (
              <GraduationCap className="w-12 h-12 text-[var(--santoto-primary)]" />
            )}
            <div>
              <h1 className={`text-xl font-extrabold brand-title transition-colors duration-300 ${
                scrolled ? 'text-white' : 'text-[var(--santoto-primary)]'
              }`}>
                SGPM
              </h1>
              <p className={`text-sm transition-colors duration-300 ${
                scrolled ? 'text-white/80' : 'text-slate-600'
              }`}>Sistema de Gestión de Planes de Mejoramiento</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {getNavItems().map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? scrolled 
                      ? 'bg-white/20 text-white shadow-sm'
                      : 'bg-[var(--santoto-primary)]/10 text-[var(--santoto-primary)] shadow-sm'
                    : scrolled
                      ? 'text-white/80 hover:text-white hover:bg-white/10'
                      : 'text-slate-600 hover:text-[var(--santoto-primary)] hover:bg-[var(--santoto-primary)]/6'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-3">
              <div className="text-right">
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  scrolled ? 'text-white' : 'text-slate-900'
                }`}>{user?.name}</p>
                <p className={`text-xs transition-colors duration-300 ${
                  scrolled ? 'text-white/70' : 'text-slate-500'
                }`}>{getRoleLabel()}</p>
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                user?.role === 'admin' ? 'bg-gradient-to-br from-rose-600 to-rose-700' :
                user?.role === 'decano' ? 'bg-gradient-to-br from-purple-600 to-purple-700' :
                user?.role === 'director_academico' ? 'bg-gradient-to-br from-indigo-600 to-indigo-700' :
                'bg-gradient-to-br from-blue-600 to-blue-700'
              }`}>
                {getRoleIcon()}
              </div>
            </div>
            <button 
              onClick={logout}
              className={`p-2 rounded-lg transition-all duration-200 ${
                scrolled
                  ? 'text-white/80 hover:text-white hover:bg-white/20'
                  : 'text-slate-500 hover:text-[var(--santoto-secondary)] hover:bg-[var(--santoto-secondary)]/10'
              }`}
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}