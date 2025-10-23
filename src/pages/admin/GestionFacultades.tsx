import { useState } from 'react';
import { Building2, Plus, Edit3, Trash2, Users, FileText } from 'lucide-react';

interface Facultad {
  id: string;
  nombre: string;
  decano: string;
  emailDecano: string;
  departamentos: string[];
  totalDocentes: number;
  planesActivos: number;
  fechaCreacion: string;
  estado: 'activa' | 'inactiva';
}

export function GestionFacultades() {
  const [facultades, setFacultades] = useState<Facultad[]>([
    {
      id: '1',
      nombre: 'Ingeniería',
      decano: 'Dr. Carlos Rodríguez',
      emailDecano: 'carlos.rodriguez@universidad.edu',
      departamentos: ['Sistemas', 'Industrial', 'Civil', 'Electrónica'],
      totalDocentes: 45,
      planesActivos: 23,
      fechaCreacion: '15 Ene 2020',
      estado: 'activa'
    },
    {
      id: '2',
      nombre: 'Ciencias',
      decano: 'Dra. María González',
      emailDecano: 'maria.gonzalez@universidad.edu',
      departamentos: ['Matemáticas', 'Física', 'Química', 'Biología'],
      totalDocentes: 38,
      planesActivos: 18,
      fechaCreacion: '10 Mar 2019',
      estado: 'activa'
    }
  ]);

  const [mostrarModal, setMostrarModal] = useState(false);
  const [facultadEditando, setFacultadEditando] = useState<Facultad | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    decano: '',
    emailDecano: '',
    departamentos: [''],
    estado: 'activa' as Facultad['estado']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const departamentosFiltrados = formData.departamentos.filter(d => d.trim() !== '');

    if (facultadEditando) {
      setFacultades(facultades.map(f => f.id === facultadEditando.id ? { ...f, ...formData, departamentos: departamentosFiltrados } : f));
    } else {
      const nuevaFacultad: Facultad = {
        id: Date.now().toString(),
        ...formData,
        departamentos: departamentosFiltrados,
        totalDocentes: 0,
        planesActivos: 0,
        fechaCreacion: new Date().toLocaleDateString('es-ES')
      };
      setFacultades([...facultades, nuevaFacultad]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({ nombre: '', decano: '', emailDecano: '', departamentos: [''], estado: 'activa' });
    setFacultadEditando(null);
    setMostrarModal(false);
  };

  const editarFacultad = (facultad: Facultad) => {
    setFacultadEditando(facultad);
    setFormData({ nombre: facultad.nombre, decano: facultad.decano, emailDecano: facultad.emailDecano, departamentos: [...facultad.departamentos, ''], estado: facultad.estado });
    setMostrarModal(true);
  };

  const eliminarFacultad = (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta facultad?')) {
      setFacultades(facultades.filter(f => f.id !== id));
    }
  };

  const agregarDepartamento = () => setFormData({ ...formData, departamentos: [...formData.departamentos, ''] });
  const actualizarDepartamento = (index: number, valor: string) => {
    const nuevos = [...formData.departamentos];
    nuevos[index] = valor;
    setFormData({ ...formData, departamentos: nuevos });
  };
  const eliminarDepartamento = (index: number) => {
    const nuevos = formData.departamentos.filter((_, i) => i !== index);
    setFormData({ ...formData, departamentos: nuevos.length > 0 ? nuevos : [''] });
  };

  return (
    <div 
      className="min-h-screen py-8"
      style={{
        backgroundImage: 'url(https://gestion.santototunja.edu.co/wp-content/uploads/2021/06/Santoto_Tunja_Produccion_fotografica_21.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border-2 border-white/40">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[var(--santoto-primary)] mb-2 drop-shadow-md">Gestión de Facultades</h1>
              <p className="text-slate-800 font-medium drop-shadow">Administra las facultades y sus departamentos</p>
            </div>
          <button onClick={() => setMostrarModal(true)} className="flex items-center space-x-2 px-4 py-2 bg-[var(--santoto-primary)] text-white rounded-xl hover:bg-[var(--santoto-primary)]/90 transition-colors">
            <Plus className="w-5 h-5" />
            <span>Nueva Facultad</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {facultades.map((facultad) => (
          <div key={facultad.id} className="backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40 overflow-hidden">
            <div className="bg-gradient-to-r from-[var(--santoto-primary)]/10 to-[var(--santoto-primary)]/6 p-6 border-b border-slate-200">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[var(--santoto-primary)] rounded-xl flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{facultad.nombre}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${facultad.estado === 'activa' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {facultad.estado}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => editarFacultad(facultad)} className="p-2 text-[var(--santoto-primary)] hover:bg-[var(--santoto-primary)]/10 rounded-lg transition-colors">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => eliminarFacultad(facultad.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h4 className="text-sm font-medium text-slate-700 mb-2">Decano</h4>
                <p className="text-slate-900 font-medium">{facultad.decano}</p>
                <p className="text-sm text-slate-600">{facultad.emailDecano}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-white/40 rounded-xl">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-5 h-5 text-[var(--santoto-primary)]" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{facultad.totalDocentes}</p>
                  <p className="text-xs text-slate-600">Docentes</p>
                </div>
                <div className="text-center p-3 bg-white/40 rounded-xl">
                  <div className="flex items-center justify-center mb-2">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{facultad.planesActivos}</p>
                  <p className="text-xs text-slate-600">Planes</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-slate-700 mb-2">Departamentos ({facultad.departamentos.length})</h4>
                <div className="flex flex-wrap gap-2">
                  {facultad.departamentos.map((depto, index) => (
                    <span key={index} className="px-3 py-1 bg-[var(--santoto-primary)]/10 text-[var(--santoto-primary)] text-xs font-medium rounded-full">{depto}</span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-slate-500 border-t border-slate-200 pt-3">Creada el {facultad.fechaCreacion}</div>
            </div>
          </div>
        ))}
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="backdrop-blur-md bg-white/90 rounded-2xl p-8 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-white/40">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{facultadEditando ? 'Editar Facultad' : 'Nueva Facultad'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nombre de la Facultad</label>
                <input type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nombre del Decano</label>
                <input type="text" value={formData.decano} onChange={(e) => setFormData({...formData, decano: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email del Decano</label>
                <input type="email" value={formData.emailDecano} onChange={(e) => setFormData({...formData, emailDecano: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Departamentos</label>
                <div className="space-y-2">
                  {formData.departamentos.map((depto, index) => (
                    <div key={index} className="flex space-x-2">
                      <input type="text" value={depto} onChange={(e) => actualizarDepartamento(index, e.target.value)} placeholder={`Departamento ${index + 1}`} className="flex-1 px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent" />
                      {formData.departamentos.length > 1 && (
                        <button type="button" onClick={() => eliminarDepartamento(index)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={agregarDepartamento} className="w-full py-2 px-4 border border-dashed border-slate-300 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">+ Agregar Departamento</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Estado</label>
                <select value={formData.estado} onChange={(e) => setFormData({...formData, estado: e.target.value as Facultad['estado']})} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--santoto-primary)] focus:border-transparent">
                  <option value="activa">Activa</option>
                  <option value="inactiva">Inactiva</option>
                </select>
              </div>
              <div className="flex space-x-4 pt-4">
                <button type="button" onClick={resetForm} className="flex-1 py-2 px-4 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 py-2 px-4 bg-[var(--santoto-primary)] text-white rounded-xl hover:bg-[var(--santoto-primary)]/90 transition-colors">{facultadEditando ? 'Actualizar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}