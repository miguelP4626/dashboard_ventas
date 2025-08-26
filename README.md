# Dashboard de Equipos Electrónicos - AdminLTE Style

Un dashboard moderno y responsivo para la gestión y reportes de equipos electrónicos durante el año 2024.

## 🚀 Características

- **Diseño tipo AdminLTE**: Interfaz moderna y profesional
- **Dashboard responsivo**: Funciona en dispositivos móviles y de escritorio
- **Estadísticas en tiempo real**: Contadores de equipos por estado
- **Gráficos interactivos**: Distribución por tipo y estado mensual
- **Tabla de equipos**: Lista completa con filtros y búsqueda
- **Reporte anual**: Generación de reportes con gráficos y estadísticas
- **Exportación de datos**: Exportar a CSV
- **Dataset completo**: 12 equipos electrónicos con datos realistas

## 📊 Dataset Incluido

El dashboard incluye un dataset completo de equipos electrónicos con:

- **Laptops**: Dell XPS 13, Lenovo ThinkPad
- **Desktops**: HP EliteDesk, Apple iMac
- **Tablets**: iPad Pro, Samsung Galaxy Tab
- **Smartphones**: Samsung Galaxy S24 Ultra, iPhone 15 Pro
- **Monitores**: LG UltraWide, Dell UltraSharp
- **Impresoras**: HP LaserJet, Canon PIXMA

Cada equipo incluye:
- Información básica (ID, nombre, tipo, marca, modelo)
- Estado actual (Activo, Mantenimiento, Inactivo)
- Fechas de adquisición y último mantenimiento
- Usuario asignado y departamento
- Costo y especificaciones técnicas
- Fecha de garantía

## 🎯 Funcionalidades Principales

### 1. Dashboard Principal
- Tarjetas de estadísticas con contadores
- Gráfico de distribución por tipo de equipo
- Gráfico de estado de equipos por mes

### 2. Gestión de Equipos
- Tabla completa con todos los equipos
- Filtros por tipo y estado
- Búsqueda por texto en tiempo real
- Badges de estado con colores distintivos

### 3. Reportes
- **Reporte Anual**: Resumen completo del año 2024
- Estadísticas de inversión total
- Distribución por tipo y estado
- Tabla detallada de equipos
- Gráficos interactivos

### 4. Exportación
- Exportar a CSV con todos los datos
- Preparado para exportación a PDF (en desarrollo)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Grid y Flexbox
- **JavaScript ES6+**: Funcionalidad interactiva
- **Chart.js**: Gráficos interactivos y responsivos
- **Font Awesome**: Iconos profesionales
- **Diseño Responsivo**: Mobile-first approach

## 📱 Características Responsivas

- Sidebar colapsable en dispositivos móviles
- Grid adaptativo para diferentes tamaños de pantalla
- Tablas con scroll horizontal en pantallas pequeñas
- Botones y controles optimizados para touch

## 🚀 Cómo Usar

### 1. Abrir el Dashboard
- Abre `index.html` en tu navegador web
- El dashboard se cargará automáticamente con todos los datos

### 2. Navegación
- **Dashboard**: Vista principal con estadísticas y gráficos
- **Equipos**: Lista completa de equipos
- **Reportes**: Generación de reportes anuales
- **Mantenimiento**: Gestión de mantenimientos (en desarrollo)
- **Usuarios**: Gestión de usuarios (en desarrollo)

### 3. Filtros y Búsqueda
- Usa el campo de búsqueda para encontrar equipos específicos
- Filtra por tipo de equipo (Laptop, Desktop, Tablet, etc.)
- Filtra por estado (Activo, Mantenimiento, Inactivo)

### 4. Generar Reportes
- Haz clic en "Generar Reporte Anual" para ver el resumen del año
- El reporte incluye estadísticas, gráficos y tabla detallada
- Usa ESC o haz clic fuera del modal para cerrarlo

### 5. Exportar Datos
- **Exportar CSV**: Descarga todos los datos filtrados en formato CSV
- **Exportar PDF**: Función en desarrollo

## 📊 Interpretación de Datos

### Estados de Equipos
- **🟢 Activo**: Equipo funcionando correctamente
- **🟡 Mantenimiento**: Equipo en proceso de mantenimiento
- **🔴 Inactivo**: Equipo fuera de servicio

### Tipos de Equipos
- **Laptop**: Computadoras portátiles
- **Desktop**: Computadoras de escritorio
- **Tablet**: Tablets y iPads
- **Smartphone**: Teléfonos inteligentes
- **Monitor**: Pantallas y monitores
- **Impresora**: Impresoras y dispositivos de impresión

## 🔧 Personalización

### Agregar Nuevos Equipos
Para agregar nuevos equipos, edita el array `equipmentDataset` en `script.js`:

```javascript
{
    id: "EQ013",
    nombre: "Nuevo Equipo",
    tipo: "Laptop",
    marca: "Marca",
    modelo: "Modelo",
    estado: "Activo",
    fechaAdquisicion: "2024-12-01",
    ultimoMantenimiento: "2024-12-01",
    usuarioAsignado: "Usuario",
    departamento: "Departamento",
    costo: 999.99,
    garantia: "2027-12-01",
    especificaciones: {
        procesador: "Procesador",
        ram: "RAM",
        almacenamiento: "Almacenamiento",
        pantalla: "Pantalla"
    }
}
```

### Modificar Colores
Los colores principales se pueden modificar en `styles.css`:
- Gradientes del sidebar: `.main-sidebar`
- Colores de las tarjetas de estadísticas: `.stat-card:nth-child(n) .stat-icon`
- Colores de los botones: `.btn-primary`, `.btn-success`, `.btn-info`

## 🌟 Características Avanzadas

- **Animaciones CSS**: Transiciones suaves y efectos hover
- **Gráficos Interactivos**: Chart.js con opciones responsivas
- **Filtrado en Tiempo Real**: Búsqueda y filtros instantáneos
- **Modal Responsivo**: Reporte anual con diseño adaptativo
- **Gestión de Estado**: Filtros persistentes y navegación fluida

## 📈 Casos de Uso

- **Departamentos de IT**: Gestión de inventario de equipos
- **Empresas**: Control de activos tecnológicos
- **Instituciones Educativas**: Seguimiento de equipos de cómputo
- **Consultores**: Reportes para clientes
- **Auditores**: Verificación de inventarios

## 🔮 Próximas Funcionalidades

- [ ] Exportación a PDF
- [ ] Sistema de usuarios y autenticación
- [ ] Gestión de mantenimientos
- [ ] Notificaciones de garantía
- [ ] API REST para integración
- [ ] Base de datos persistente
- [ ] Múltiples años de datos
- [ ] Reportes personalizables

## 📝 Licencia

Este proyecto es de uso libre para fines educativos y comerciales.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**Desarrollado con ❤️ para la gestión eficiente de equipos electrónicos**
