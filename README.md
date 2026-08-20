

# 🎨 ColorCraft — Generador Interactivo de Paletas de Colores

Una aplicación web interactiva, accesible y responsive desarrollada en HTML5, CSS3 y JavaScript vanilla. Permite generar paletas de colores aleatorias en múltiples formatos (HEX, HSL y RGBA), ajustar el tamaño de la paleta, fijar colores favoritos y almacenar tus combinaciones preferidas en `localStorage`.

---

## 🚀 Demo En Vivo

Puedes probar la aplicación desplegada en GitHub Pages:  
👉 **[Ver Demo en GitHub Pages](https://github.com/tato1129/ProyectoM1_JavierDiaz-.git)** *(Reemplaza con tu enlace definitivo)*

---

## ✨ Características Principales

### 📋 Alcance Funcional Mínimo
- **Generación dinámica:** Botón principal *"Generar paleta"* operativo que crea combinaciones aleatorias en tiempo real.
- **Soporte para atajos de teclado:** Presiona la barra espaciadora (`Spacebar`) para generar una nueva paleta al instante.
- **Tamaños configurables:** Selección entre 6, 8 o 9 colores con renderizado adaptativo en grilla.
- **Formatos múltiples:** Conversión y visualización instantánea en formatos **HEX**, **HSL** y **RGBA**.
- **Microfeedback:** Notificaciones estilo *toast* al copiar un código o guardar una paleta.
- **HTML Semántico y Accesibilidad:**
  - Uso de etiquetas `<main>`, `<header>`, `<section>`, `<article>`.
  - Atributos `aria-label`, `aria-live` y `role="status"` para lectores de pantalla.
  - Indicadores de foco visibles (`:focus-visible`) para navegación por teclado.
  - Alto contraste entre textos y fondos.

### 🌟 Extra Credit & Mejoras Visuales
- 🔒 **Bloqueo de colores:** Permite fijar colores específicos mientras el resto se regenera.
- 💾 **Persistencia en `localStorage`:** Guarda tus paletas favoritas en el navegador para cargarlas cuando quieras.
- 📋 **Copiar al portapapeles:** Haz clic en cualquier tarjeta para copiar el código de color directamente.
- ✨ **Animaciones y UI/UX moderna:** Transiciones suaves, efectos glassmorphism en los botones y diseño responsive adaptado a escritorio y dispositivos móviles.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Estructura semántica del documento.
- **CSS3:** Variables CSS (`custom properties`), CSS Grid, Flexbox y animaciones keyframes.
- **JavaScript (ES6+):** Manipulación dinámica del DOM, procesamiento de cadenas, eventos del sistema y Clipboard API.
- **Git & GitHub:** Control de versiones y alojamiento de código.
- **GitHub Pages:** Despliegue de la aplicación estática.

---

## 📁 Estructura del Proyecto

```text
.
├── index.html     # Estructura semántica de la aplicación
├── styles.css     # Estilos globales, layout, temas y animaciones
├── app.js         # Lógica del estado, conversor de colores y eventos DOM
└── README.md      # Documentación del proyecto