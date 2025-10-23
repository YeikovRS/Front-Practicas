import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Header } from './components/Header';
import { DocenteDashboard } from './pages/dashboards/DocenteDashboard';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { DecanoDashboard } from './pages/dashboards/DecanoDashboard';
import { DirectorDashboard } from './pages/dashboards/DirectorDashboard';
import { PlansAssignment } from './pages/PlansAssignment';
import { EvidenceUpload } from './pages/EvidenceUpload';
import { PlanesRevision } from './pages/decano/PlanesRevision';
import { SeguimientoPlanes } from './pages/director/SeguimientoPlanes';
import { GestionUsuarios } from './pages/admin/GestionUsuarios';
import { GestionFacultades } from './pages/admin/GestionFacultades';
import { Reportes } from './pages/admin/Reportes';
import { DocentesFacultad } from './pages/decano/DocentesFacultad';
import { ReportesDecano } from './pages/decano/ReportesDecano';
import { Metricas } from './pages/director/Metricas';
import { Estrategias } from './pages/director/Estrategias';
import { AsignacionPlanes } from './pages/director/AsignacionPlanes';

function AppContent() {
  const { user, isLoading } = useAuth();

  // Mientras carga la sesión, mostramos un loader
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-[var(--santoto-primary)]/10 to-[var(--santoto-primary)]/6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-pulse bg-[var(--santoto-primary)]">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
          <p className="text-slate-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario logueado, mostramos el login
  if (!user) {
    return <Login />;
  }

  // Retorna el dashboard según el rol del usuario
  const getDashboardComponent = () => {
    switch (user.role) {
      case 'admin': return <AdminDashboard />;
      case 'decano': return <DecanoDashboard />;
      case 'director_academico': return <DirectorDashboard />;
      default: return <DocenteDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-[var(--santoto-primary)]/10 to-[var(--santoto-primary)]/6">
      <Header />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={getDashboardComponent()} />
          <Route 
            path="/planes-docentes" 
            element={
              <ProtectedRoute allowedRoles={['docente']}>
                <PlansAssignment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/evidencias-docentes" 
            element={
              <ProtectedRoute allowedRoles={['docente']}>
                <EvidenceUpload />
              </ProtectedRoute>
            } 
          />
          
          {/* Rutas del Decano */}
          <Route 
            path="/decano/planes" 
            element={
              <ProtectedRoute allowedRoles={['decano']}>
                <PlanesRevision />
              </ProtectedRoute>
            } 
          />
          
          {/* Rutas del Director */}
          <Route 
            path="/director/asignacion" 
            element={
              <ProtectedRoute allowedRoles={['director_academico']}>
                <AsignacionPlanes />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/director/seguimiento" 
            element={
              <ProtectedRoute allowedRoles={['director_academico']}>
                <SeguimientoPlanes />
              </ProtectedRoute>
            } 
          />
          
          {/* Rutas del Admin */}
          <Route 
            path="/admin/usuarios" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <GestionUsuarios />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/facultades" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <GestionFacultades />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reportes" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Reportes />
              </ProtectedRoute>
            } 
          />
          
          {/* Rutas adicionales del Decano */}
          <Route 
            path="/decano/docentes" 
            element={
              <ProtectedRoute allowedRoles={['decano']}>
                <DocentesFacultad />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decano/reportes" 
            element={
              <ProtectedRoute allowedRoles={['decano']}>
                <ReportesDecano />
              </ProtectedRoute>
            } 
          />
          
          {/* Rutas adicionales del Director */}
          <Route 
            path="/director/metricas" 
            element={
              <ProtectedRoute allowedRoles={['director_academico']}>
                <Metricas />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/director/estrategia" 
            element={
              <ProtectedRoute allowedRoles={['director_academico']}>
                <Estrategias />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;