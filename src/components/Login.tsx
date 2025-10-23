import React, { useState } from 'react';
import { GraduationCap, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [logoOk, setLogoOk] = useState(true);
  const { login, isAuthenticating } = useAuth();

  // Valida que el email termine con dominio de la universidad
  const isValidUniversityEmail = (email: string): boolean => {
    const allowedDomains = ['@usantoto.edu.co', '@ustatunja.edu.co'];
    return allowedDomains.some(domain => email.toLowerCase().endsWith(domain.toLowerCase()));
  };

  // Validamos el dominio en tiempo real mientras el usuario escribe
  const isEmailValid = email.trim() === '' || isValidUniversityEmail(email.trim());

  // Logs de depuración para ver cuando cambia el error
  React.useEffect(() => {
    console.debug('[Login] Error state changed:', error);
  }, [error]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    await handleLogin();
  };

  const handleLogin = async () => {
    console.debug('[Login] handleLogin called');
    
    // Primero validamos que los campos no estén vacíos
    if (!email.trim() || !password.trim()) {
      console.debug('[Login] Empty fields detected');
      setError('Por favor, completa todos los campos.');
      return;
    }

    // Validamos que sea un correo institucional
    if (!isValidUniversityEmail(email.trim())) {
      console.debug('[Login] Invalid university domain detected');
      setError('Solo se permiten correos institucionales (@usantoto.edu.co o @ustatunja.edu.co)');
      return;
    }
    
    console.debug('[Login] Clearing previous errors');
    setError(''); // Limpiamos errores anteriores
    
    try {
      console.debug('[Login] About to call login function');
      
      // Caso de prueba para validar el mensaje de error
      if (email === 'test@test.com') {
        console.debug('[Login] Test case - showing error immediately');
        setError('Credenciales incorrectas. Por favor, verifica tu email y contraseña.');
        return;
      }
      
      const success = await login(email.trim(), password);
      console.debug('[Login] Login result received:', success);
      
      if (!success) {
        console.debug('[Login] Setting error message for failed login');
        setError('Credenciales incorrectas. Por favor, verifica tu email y contraseña.');
        console.debug('[Login] Error state set, should show message now');
      } else {
        console.debug('[Login] Login successful, should redirect');
        setError(''); // Nos aseguramos que no hay errores
      }
    } catch (err) {
      console.error('Login error caught:', err);
      setError('Ocurrió un error al iniciar sesión. Intenta de nuevo más tarde.');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleLogin();
    }
  };

  // demoCredentials removed - production login

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://santotostereo.co/wp-content/uploads/2025/08/2-fachada-color-final-e1756410809179-1140x694.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      
      {/* Overlay semi-transparente */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-[var(--santoto-primary)]/80 to-[var(--santoto-primary)]/70"></div>
      
      {/* Contenido */}
      <div className="w-full max-w-md relative z-10">
        {/* Contenedor principal con contorno */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border-2 border-white/40 ring-4 ring-[var(--santoto-primary)]/30 relative">
          {/* Contorno decorativo */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--santoto-primary)] via-[var(--santoto-secondary)] to-[var(--santoto-primary)] rounded-2xl blur-sm opacity-20"></div>
          <div className="relative bg-white/60 backdrop-blur-sm rounded-xl p-6 -m-6">
            
            {/* Logo and Title */}
            <div className="text-center mb-8">
              <div className="mx-auto mb-4 flex items-center justify-center">
            {logoOk ? (
              <img
                src="/src/assets/santoto-logo.png"
                alt="Santoto Tunja"
                className="h-48 object-contain"
                style={{ width: 'auto' }}
                onError={() => setLogoOk(false)}
                onLoad={() => setLogoOk(true)}
              />
            ) : (
              <GraduationCap className="w-16 h-16 text-[var(--santoto-primary)]" />
            )}
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--santoto-primary)' }}>
            SGPM
          </h1>
          <p className="text-slate-600">Sistema de Gestión de Planes de Mejoramiento</p>
          <p className="text-sm text-slate-500 mt-1">Universidad Santo Tomás</p>
        </div>

        {/* Login Form */}
        <div className="bg-transparent p-0">

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Email Field */}
            <div className="relative pb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Correo Electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/30 backdrop-blur-sm ${
                    isEmailValid 
                      ? 'border-slate-200 focus:ring-[var(--santoto-primary)]' 
                      : 'border-red-300 focus:ring-red-500'
                  }`}
                  placeholder="tu.email@ustatunja.edu.co"
                  required
                />
              </div>
              {!isEmailValid && email.trim() !== '' && (
                <p className="text-sm text-red-600 mt-1 absolute">
                  Solo se permiten correos institucionales (@usantoto.edu.co o @ustatunja.edu.co)
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent transition-all duration-200 bg-white/30 backdrop-blur-sm"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div aria-live="polite" className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleLogin}
              disabled={isAuthenticating || !email.trim() || !password.trim() || !isEmailValid}
              className="w-full py-3 bg-[var(--santoto-primary)] text-white font-medium rounded-xl hover:bg-[var(--santoto-primary)]/90 focus:ring-2 focus:ring-[var(--santoto-primary)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {isAuthenticating ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>
        </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-white font-medium drop-shadow-lg">
            Universidad Santo Tomás - Seccional Tunja © 2025
          </p>
        </div>
      </div>
    </div>
  );
}
