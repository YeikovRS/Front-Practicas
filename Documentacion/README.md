# 📚 SGPM - Sistema de Gestión de Planes de Mejoramiento

Sistema web para la gestión de planes de mejoramiento académico de la Universidad Santo Tomás - Tunja.

![Universidad Santo Tomás](https://img.shields.io/badge/Universidad-Santo%20Tomás-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)

## 🎯 ¿Qué hace este proyecto?

SGPM es una plataforma que permite a la universidad gestionar todo el ciclo de vida de los planes de mejoramiento académico. Desde que un director asigna un plan hasta que el docente sube las evidencias de cumplimiento.

### Usuarios del sistema

- **👨‍🏫 Docentes**: Reciben, aceptan y cumplen planes de mejoramiento
- **👔 Decanos**: Revisan y aprueban planes para su facultad
- **🎓 Director Académico**: Asigna planes y hace seguimiento institucional
- **⚙️ Administradores**: Gestionan usuarios, facultades y reportes

## 🚀 Inicio rápido

### Requisitos previos

Necesitas tener instalado:
- Node.js (versión 18 o superior)
- npm o yarn
- Un navegador moderno

### Instalación

```bash
# Clona el repo
git clone [url-del-repositorio]

# Entra a la carpeta
cd project

# Instala las dependencias
npm install

# Arranca el servidor de desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`

## 🔑 Usuarios de prueba

Puedes iniciar sesión con estos usuarios:

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Docente | diego.vela@ustatunja.edu.co | docente123 |
| Admin | admin@usantoto.edu.co | admin123 |
| Decano | decano@ustatunja.edu.co | decano123 |
| Director | director@usantoto.edu.co | director123 |

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.tsx      # Navegación principal
│   ├── Login.tsx       # Formulario de login
│   └── ProtectedRoute.tsx  # Control de acceso por rol
├── contexts/           # Gestión de estado global
│   └── AuthContext.tsx # Manejo de autenticación
├── pages/              # Páginas principales
│   ├── dashboards/     # Páginas de inicio por rol
│   ├── admin/          # Páginas del administrador
│   ├── decano/         # Páginas del decano
│   └── director/       # Páginas del director académico
├── types/              # Definiciones de TypeScript
│   ├── auth.ts         # Tipos de usuarios
│   └── plans.ts        # Tipos de planes
└── assets/             # Imágenes y recursos
```

## 🎨 Tecnologías usadas

- **React 18**: Framework principal
- **TypeScript**: Para tener código más seguro
- **Vite**: Build tool super rápido
- **Tailwind CSS**: Estilos utility-first
- **React Router**: Navegación entre páginas
- **Lucide React**: Iconos bonitos

## 🌟 Características principales

### ✅ Ya implementado

- 🔐 Login con validación de correos institucionales
- 👥 Sistema multi-rol (4 tipos de usuarios)
- 🎨 Diseño glassmorphism moderno
- 📱 Responsive (se ve bien en celular)
- 🛡️ Rutas protegidas por rol
- 🎯 Dashboards personalizados
- 📊 Gestión de planes de mejoramiento
- 📄 Carga de evidencias
- 👨‍💼 Gestión de usuarios y facultades
- 📈 Reportes y métricas

### 🚧 Por implementar

- [ ] Conexión con backend real
- [ ] Notificaciones en tiempo real
- [ ] Exportación de reportes (PDF, Excel)
- [ ] Gráficas interactivas
- [ ] Búsqueda global
- [ ] Historial de cambios
- [ ] Modo oscuro
- [ ] Tests automatizados

## 🎭 Roles y permisos

### Docente
- Ve sus planes asignados
- Acepta o rechaza planes
- Sube evidencias de cumplimiento
- Ve su historial

### Decano
- Revisa planes de su facultad
- Aprueba o rechaza planes
- Ve estadísticas de sus docentes
- Genera reportes de facultad

### Director Académico
- Asigna planes a docentes
- Hace seguimiento institucional
- Ve métricas generales
- Define estrategias

### Administrador
- Gestiona usuarios del sistema
- Administra facultades
- Genera reportes generales
- Configura el sistema

## 🔧 Scripts disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor local

# Build
npm run build        # Crea versión de producción

# Linting
npm run lint         # Revisa el código

# Preview
npm run preview      # Previsualiza el build
```

## 🎨 Guía de estilos

### Colores institucionales

```css
--santoto-primary: #0C3B7B    /* Azul principal */
--santoto-secondary: #C92F24  /* Rojo institucional */
--santoto-accent: #FFDD00     /* Amarillo de acento */
--santoto-muted: #BEC3CF      /* Gris suave */
```

### Componentes principales

#### GlassCard
Tarjetas con efecto de vidrio esmerilado:
```css
backdrop-blur-md bg-white/60 rounded-2xl shadow-lg border-2 border-white/40
```

#### Botones
```css
/* Primario */
bg-[var(--santoto-primary)] text-white rounded-xl hover:opacity-90

/* Secundario */
bg-white text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50
```

## 🐛 Problemas conocidos

- Los datos no persisten (todo es mock data)
- No hay validación robusta en formularios
- Falta manejo de errores centralizado
- Algunas funciones están comentadas para implementación futura

## 🤝 ¿Cómo contribuir?

1. Haz fork del proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commitea tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Notas de desarrollo

### Convenciones de código
- Usa TypeScript siempre que sea posible
- Los componentes en PascalCase
- Los archivos de páginas en el folder correcto por rol
- Comenta las funciones complejas
- Mantén los componentes pequeños y reutilizables

### Estructura de commits
```
feat: Nueva característica
fix: Corrección de bug
style: Cambios de estilo
refactor: Refactorización de código
docs: Cambios en documentación
test: Añadir tests
```

## 📞 Contacto y soporte

Para dudas o problemas:
- Revisa la documentación en `/docs`
- Abre un issue en GitHub
- Contacta al equipo de desarrollo

## 📄 Licencia

Este proyecto es propiedad de la Universidad Santo Tomás - Tunja.

---

Desarrollado con ❤️ para la comunidad tomasina
