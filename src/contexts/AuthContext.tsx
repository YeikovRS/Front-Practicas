import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '../types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Usuarios de prueba - en producción esto vendrá del backend
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'diego.vela@ustatunja.edu.co',
    password: 'docente123',
    name: 'Diego Vela',
    role: 'docente',
  },
  {
    id: '2',
    email: 'admin@usantoto.edu.co',
    password: 'admin123',
    name: 'María González',
    role: 'admin',
  },
  {
    id: '3',
    email: 'decano@ustatunja.edu.co',
    password: 'decano123',
    name: 'Carlos Rodríguez',
    role: 'decano',
  },
  {
    id: '4',
    email: 'director@usantoto.edu.co',
    password: 'director123',
    name: 'Lizeth Parra',
    role: 'director_academico',
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Al cargar, revisa si hay una sesión guardada
  useEffect(() => {
    const storedUser = localStorage.getItem('sgpm_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsAuthenticating(true);
    
    try {
      // Simulamos un delay de red (en producción esto será una llamada al API)
      await new Promise(resolve => setTimeout(resolve, 1000));

      console.debug('[Auth] Intentando login para:', email);
      const foundUser = mockUsers.find(u => u.email === email && u.password === password);

      if (foundUser) {
        console.debug('[Auth] Login exitoso:', email);
        // Quitamos el password antes de guardarlo
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('sgpm_user', JSON.stringify(userWithoutPassword));
        setIsAuthenticating(false);
        return true;
      }

      console.debug('[Auth] Login fallido:', email, '- usuario o contraseña incorrectos');
      setIsAuthenticating(false);
      return false;
    } catch (error) {
      console.error('[Auth] Error en login:', error);
      setIsAuthenticating(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sgpm_user');
    // Mandamos al usuario de vuelta al login y limpiamos la URL
    window.location.href = '/';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, isAuthenticating }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook para usar el contexto fácilmente
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}