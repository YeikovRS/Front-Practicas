import { useAuth } from '../contexts/AuthContext';
import { User } from '../types/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: User['role'][]; // Roles que pueden ver esta página
}

// Este componente protege las rutas según el rol del usuario
export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth();

  // Si no hay usuario, el App.tsx ya maneja mostrar el login
  if (!user) {
    return null;
  }

  // Si especificamos roles permitidos y el usuario no está en la lista
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-[var(--santoto-primary)]/5 to-[var(--santoto-secondary)]/5 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Acceso Denegado</h2>
          <p className="text-slate-600">No tienes permisos para acceder a esta sección.</p>
        </div>
      </div>
    );
  }

  // Todo bien, mostramos la página
  return <>{children}</>;
}