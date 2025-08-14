/ 📁 ARCHIVO: README.md
// 📍 UBICACIÓN: /yegate-calculator/README.md (raíz del proyecto)
// 🎯 PROPÓSITO: Documentación del proyecto
// =============================================================================

# 🦋 Calculadora Yégate - Patrimonio Cultural de Panamá

Una aplicación web interactiva para el seguimiento de puntos y gamificación del proyecto Yégate, promoviendo el turismo cultural interno en Panamá.

## 📋 Características

- ✅ **Sistema de login dual**: Username de Instagram o código de acceso
- ✅ **Panel de administrador**: Gestión completa de usuarios y puntos
- ✅ **Gamificación**: 5 niveles de progreso cultural
- ✅ **Responsive**: Optimizado para móviles y desktop
- ✅ **Compartir social**: Integración con Instagram Stories
- ✅ **Logo oficial**: Mariposa Yégate en SVG escalable

## 🚀 Deploy Rápido

### Opción 1: Netlify (Recomendado)
1. Crea repositorio en GitHub con estos archivos
2. Conecta con Netlify
3. Deploy automático en 5 minutos

### Opción 2: Vercel
1. Sube el código a GitHub
2. Conecta con Vercel
3. Deploy instantáneo

## 📁 Estructura del Proyecto

```
yegate-calculator/
├── package.json          # Dependencias
├── netlify.toml          # Configuración Netlify
├── README.md             # Este archivo
├── public/
│   └── index.html        # Template HTML
└── src/
    ├── index.js          # Punto de entrada
    ├── index.css         # Estilos globales
    └── App.js            # Componente principal
```

## 🔐 Credenciales de Prueba

### Usuarios (Códigos de Acceso):
- `MEX2024` - María González (347 puntos)
- `CPR2024` - Carlos Rodríguez (124 puntos)
- `AHM2024` - Ana Morales (818 puntos)

### Administrador:
- Contraseña: `YegateAdmin2024`

## 🎯 Sistema de Puntos

| Actividad | Puntos | Descripción |
|-----------|--------|-------------|
| Reto Parador Fotográfico | 50 | Foto en lugar específico |
| Trivia Cultural | 20 | Respuesta correcta |
| Lugar Visitado | 30 | Check-in en sitio cultural |
| Historia Compartida | 15 | Share en Instagram |
| Like en Post | 5 | Interacción básica |
| Comentario | 10 | Participación activa |
| Lunes de Leyenda | 25 | Lectura completada |
| Personaje Histórico | 25 | Aprendizaje cultural |

## 🏆 Niveles

1. **Explorador Novato** (0-100 pts)
2. **Aventurero Cultural** (101-300 pts)
3. **Guardián del Patrimonio** (301-600 pts)
4. **Embajador Panameño** (601-1000 pts)
5. **Maestro Yégate** (1000+ pts)

## 🛠️ Instalación Local

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/yegate-calculator.git

# Instalar dependencias
cd yegate-calculator
npm install

# Ejecutar en desarrollo
npm start

# Crear build de producción
npm run build
```

## 📱 Integración con Instagram

- **Link en Bio**: Enlace directo a la calculadora
- **QR Codes**: Acceso rápido desde stories
- **Códigos únicos**: Cada usuario tiene su código personal
- **Compartir optimizado**: Texto preformateado para stories

## 🔧 Personalización

### Cambiar Logo:
```javascript
// En src/App.js, reemplaza el componente YegateLogo
<img src="/tu-logo.png" alt="Logo" className="w-16 h-16" />
```

### Modificar Puntos:
```javascript
// En src/App.js, edita pointsSystem
photoChallenge: { points: 100, ... } // Cambia de 50 a 100
```

### Nuevos Niveles:
```javascript
// En src/App.js, agrega a levels array
{ name: 'Nuevo Nivel', min: 1500, max: 2000, color: 'bg-pink-500' }
```

## 📊 Analytics y Tracking

Para agregar Google Analytics:
1. Descomenta las líneas en `public/index.html`
2. Reemplaza `UA-XXXXXXXXX-X` con tu código
3. Deploy actualizado

## 🐛 Solución de Problemas

### Build falla:
- Verifica que todos los archivos estén en GitHub
- Revisa que package.json sea válido
- Chequea logs en Netlify dashboard

### Usuarios no aparecen:
- Verifica códigos de acceso (case sensitive)
- Revisa que username incluya @ en la base de datos

### Estilos no cargan:
- Asegúrate que Tailwind CDN esté en index.html
- Limpia cache del navegador

## 📧 Soporte

Para soporte técnico del proyecto Yégate:
- Email: soporte@yegate.com
- Instagram: @yegate_panama

## 📄 Licencia

© 2024 Proyecto Yégate - Patrimonio Cultural de Panamá
Todos los derechos reservados.

---

**¡Explora Panamá con Yégate! 🇵🇦**
