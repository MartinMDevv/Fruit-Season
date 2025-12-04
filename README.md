# 🍓 FruitSeason

Plataforma web de suscripción mensual para la entrega de frutas y verduras frescas de temporada directo a tu hogar. Desarrollada con HTML, CSS y JavaScript vanilla, ofrece una experiencia completa de e-commerce con sistema de planes, autenticación de usuarios y pasarela de pagos.

## 📋 Descripción del Proyecto

FruitSeason es una aplicación web fullstack desarrollada como proyecto semestral que simula un servicio de suscripción para la entrega semanal de cajas personalizadas de frutas y verduras de temporada. El sistema permite a los usuarios registrarse, elegir entre diferentes planes de suscripción (Básico, Familiar, Premium), conocer los productos disponibles según la estación del año, y completar el proceso de pago. El proyecto implementa una interfaz moderna y responsiva con Bootstrap 5, enfocándose en la experiencia del usuario y la presentación atractiva de productos orgánicos.

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica de las páginas
- **CSS3**: Estilos personalizados y diseño responsivo
- **Bootstrap 5.3.3**: Framework CSS para diseño y componentes
- **JavaScript (Vanilla)**: Lógica del cliente sin frameworks
- **Google Fonts (Poppins)**: Tipografía moderna
- **Google Maps API**: Integración de mapa de ubicación

### Diseño y UX
- **Bootstrap Components**: Navbar, Cards, Carousel, Forms
- **CSS Custom**: Gradientes, efectos visuales, y temas personalizados
- **Responsive Design**: Adaptación para móviles, tablets y desktop
- **LocalStorage API**: Persistencia de sesión de usuario

## 📦 Requisitos Previos

Para ejecutar este proyecto necesitas:

- **Navegador web moderno** (Chrome, Firefox, Safari, Edge)
- **Servidor local** (opcional, para desarrollo):
  - Live Server (extensión de VS Code)
  - Python SimpleHTTPServer
  - XAMPP/WAMP
  - Node.js http-server
- **Editor de código** (recomendado: VS Code)

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/fruit-season.git
cd fruit-season
```

### 2. Estructura del Proyecto

```
fruit-season/
│
├── index.html              # Página principal
├── login.html              # Página de inicio de sesión
├── register.html           # Página de registro
├── productos.html          # Catálogo de productos por temporada
├── pagar_planes.html       # Proceso de pago
│
├── styles.css              # Estilos personalizados
├── script.js               # Lógica JavaScript
│
├── img/                    # Imágenes del proyecto
│   ├── carousel1.jpeg
│   ├── carousel2.jpeg
│   ├── carousel3.jpeg
│   └── productos/          # Imágenes de productos por temporada
│       ├── primavera/
│       ├── verano/
│       ├── otono/
│       └── invierno/
│
└── README.md
```

### 3. Ejecutar la Aplicación

#### Opción 1: Abrir directamente en el navegador
```bash
# Simplemente abre index.html en tu navegador
open index.html  # MacOS
start index.html # Windows
```

#### Opción 2: Usar Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"
4. Se abrirá en `http://localhost:5500`

#### Opción 3: Usar Python
```bash
# Python 3
python -m http.server 8000

# Luego abre: http://localhost:8000
```

#### Opción 4: Usar Node.js
```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar servidor
http-server -p 8000

# Abrir: http://localhost:8000
```

## 🎯 Features

### Sistema de Usuarios
- ✅ **Registro de usuarios** con validación de campos
- ✅ **Inicio de sesión** funcional
- ✅ **Persistencia de sesión** usando LocalStorage
- ✅ **Navegación dinámica** que muestra el usuario logueado
- ✅ **Cerrar sesión** con limpieza de datos

### Planes de Suscripción
- ✅ **Plan Básico** ($12.990/mes): Caja pequeña para 1-2 personas
- ✅ **Plan Familiar** ($19.990/mes): Caja mediana para 3-4 personas
- ✅ **Plan Premium** ($28.990/mes): Caja grande para +4 personas
- ✅ **Comparación visual** de planes con tarjetas
- ✅ **Selección y redirección** automática al pago

### Catálogo de Productos
- ✅ **Productos organizados por temporada**:
  - 🌸 **Primavera** (sept-nov): Alcachofa, Espárrago, Frutilla, Lechuga, Níspero
  - ☀️ **Verano** (dic-feb): Durazno, Melón, Sandía, Tomate, Zapallo Italiano
  - 🍂 **Otoño** (mar-may): Brócoli, Manzana, Pera, Zapallo, Uvas
  - ❄️ **Invierno** (jun-ago): Coliflor, Kiwi, Mandarina, Naranja, Repollo
- ✅ **Galería visual** con imágenes de cada producto
- ✅ **Diseño responsivo** tipo grid

### Proceso de Pago
- ✅ **Resumen del plan seleccionado**
- ✅ **Formulario de datos de tarjeta**
- ✅ **Validación de campos** de pago
- ✅ **Confirmación visual** de compra exitosa
- ✅ **Redirección** tras completar el pago

### Interfaz y Diseño
- ✅ **Carrusel de ofertas** con 3 slides promocionales
- ✅ **Navegación fija** con scroll transparente
- ✅ **Hero section** con imagen de fondo y slogan
- ✅ **Secciones informativas**: Misión, Visión, Valor Agregado
- ✅ **Google Maps integrado** con ubicación
- ✅ **Formulario de contacto** en el footer
- ✅ **Diseño completamente responsivo**

### Funcionalidades JavaScript
- ✅ **Gestión de estado** del usuario
- ✅ **Validación de formularios** en tiempo real
- ✅ **Alertas dinámicas** con Bootstrap
- ✅ **Navegación condicional** según autenticación
- ✅ **Parámetros URL** para pasar datos entre páginas
- ✅ **Manipulación del DOM** dinámica

## 📄 Páginas del Sitio

### 1. **index.html** - Página Principal
- Hero section con slogan principal
- Carrusel de ofertas destacadas
- Tarjetas de planes de suscripción
- Sección de propuesta de valor
- Mapa de ubicación
- Footer con formulario de contacto

### 2. **login.html** - Inicio de Sesión
- Formulario de autenticación
- Validación de campos
- Redirección tras login exitoso
- Link a página de registro

### 3. **register.html** - Registro de Usuario
- Formulario de registro (usuario, email, contraseña)
- Validación completa
- Creación de sesión automática
- Link a página de login

### 4. **productos.html** - Catálogo
- Presentación de productos por temporada
- Cards con imágenes de cada producto
- Organización estacional con iconos
- Información de disponibilidad

### 5. **pagar_planes.html** - Proceso de Pago
- Resumen del plan seleccionado
- Formulario de pago
- Validación de tarjeta
- Mensaje de confirmación

## 🎨 Características de Diseño

### Paleta de Colores
- **Verde Principal**: `#198754` (Verde éxito Bootstrap)
- **Verde Gradiente**: `#2e8b57` → `#3cb371`
- **Blanco/Claro**: Para contraste y legibilidad
- **Sombras**: Para profundidad y jerarquía

### Tipografía
- **Familia**: Poppins (Google Fonts)
- **Pesos**: 400 (Regular), 500 (Medium), 700 (Bold)

### Efectos Visuales
- Gradientes en navbar y footer
- Overlay oscuro en hero section (40% opacidad)
- Sombras en tarjetas (`shadow-sm`)
- Transiciones suaves en hover
- Carrusel con filtro brightness (70%)

## 📱 Responsive Design

El sitio está optimizado para:

- **Desktop** (1200px+): Layout completo con 5 columnas de productos
- **Tablet** (768px - 1199px): 4 columnas, ajuste de navegación
- **Mobile** (< 768px): 
  - 2 columnas de productos
  - Carrusel de 250px de alto
  - Menú hamburguesa
  - Botones full-width

## 👥 Equipo de Desarrollo

Desarrollado como proyecto semestral de Desarrollo Fullstack 2.

## 📚 Aprendizajes del Proyecto

Este proyecto me permitió desarrollar y consolidar conocimientos en:

### Desarrollo Frontend
- **HTML5 Semántico**: Uso correcto de etiquetas semánticas para mejor SEO y accesibilidad
- **CSS Moderno**: Implementación de flexbox, grid, gradientes y efectos visuales avanzados
- **Bootstrap Framework**: Dominio de componentes, sistema de grillas y clases utilitarias
- **JavaScript Vanilla**: Manipulación del DOM sin dependencia de frameworks

### Gestión de Estado
- **LocalStorage API**: Persistencia de datos del usuario en el navegador
- **Gestión de sesiones**: Implementación de login/logout funcional
- **Paso de parámetros**: Uso de URL parameters para compartir datos entre páginas
- **Estado condicional**: Renderizado dinámico según autenticación

### Experiencia de Usuario (UX)
- **Diseño responsivo**: Adaptación fluida a diferentes tamaños de pantalla
- **Navegación intuitiva**: Flujo lógico desde exploración hasta compra
- **Feedback visual**: Alertas, confirmaciones y mensajes de éxito
- **Accesibilidad**: Labels, aria-labels y contraste adecuado

### Desarrollo Web
- **Estructura de proyecto**: Organización lógica de archivos y carpetas
- **Versionamiento**: Uso básico de Git para control de versiones
- **Integración de APIs**: Google Maps y Google Fonts
- **Optimización**: Imágenes optimizadas y carga eficiente

### Diseño Visual
- **Paletas de colores**: Selección coherente de colores de marca
- **Tipografía web**: Implementación de fuentes personalizadas
- **Composición**: Balance visual y jerarquía de información
- **Microinteracciones**: Hover effects y transiciones suaves

### Lógica de Negocio
- **Sistema de suscripciones**: Modelado de planes con diferentes características
- **Flujo de compra**: Implementación completa desde selección hasta confirmación
- **Validación de datos**: Verificación de formularios antes del envío
- **Gestión de productos**: Organización por categorías (temporadas)

### Buenas Prácticas
- **Código limpio**: Nombres descriptivos y estructura clara
- **Comentarios útiles**: Documentación del código JavaScript
- **Separación de concerns**: HTML (estructura), CSS (presentación), JS (lógica)
- **Reutilización**: Función genérica para mostrar alertas

## 🔄 Posibles Mejoras Futuras

### Funcionalidades
- [ ] Integración con backend real (Node.js/Spring Boot)
- [ ] Base de datos para usuarios y pedidos
- [ ] Pasarela de pago real (WebPay, Stripe, PayPal)
- [ ] Sistema de recuperación de contraseña
- [ ] Panel de administración para gestionar productos
- [ ] Historial de pedidos por usuario
- [ ] Sistema de calificaciones y reseñas
- [ ] Notificaciones por email

### UX/UI
- [ ] Animaciones más elaboradas (AOS, GSAP)
- [ ] Modo oscuro
- [ ] Personalización de cajas (seleccionar productos específicos)
- [ ] Calculadora de envío según ubicación
- [ ] Chat en vivo o chatbot
- [ ] Galería de imágenes expandible
- [ ] Filtros y búsqueda de productos

### Optimización
- [ ] Lazy loading de imágenes
- [ ] Compresión de assets
- [ ] Service Workers (PWA)
- [ ] Minificación de CSS/JS
- [ ] CDN para imágenes
- [ ] Caché de recursos

### Seguridad
- [ ] Encriptación de contraseñas
- [ ] JWT para autenticación
- [ ] Validación del lado del servidor
- [ ] Protección contra XSS/CSRF
- [ ] HTTPS obligatorio

## 🌟 Capturas de Pantalla

### Página Principal
![Hero Section](<img width="1900" height="1078" alt="image" src="https://github.com/user-attachments/assets/58ce6eba-7105-49f9-858c-bc14f11cc56f" />
)

### Planes de Suscripción
Tres opciones de planes con precios competitivos y características claras.

### Productos por Temporada
Catálogo visual organizado por estaciones del año con productos frescos.

## 🤝 Contribución

Si deseas contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 📧 Contacto ficticio para proyecto

Para consultas o sugerencias:
- Email: fruitseason@gmail.com

---

⭐ **Proyecto desarrollado como parte del curso de Desarrollo Fullstack 2** | Si te gustó, no olvides darle una estrella en GitHub
