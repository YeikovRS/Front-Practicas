export interface User {
  id: string;
  email: string;
  name: string;
  role: 'docente' | 'admin' | 'decano' | 'director_academico';
  avatar?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticating: boolean;
}