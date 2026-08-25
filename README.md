# 🖥️ Dennis Fuentes — Windows 98 Retro Portfolio & OS Simulator

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-000080?style=for-the-badge&logo=audio&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

<p align="center">
  <b>Portafolio interactivo de doble experiencia: Vista Landing estilo Bento Retro + Escritorio virtual interactivo de Windows 98.</b>
</p>

[🌐 Ver Demo en Vivo](https://github.com/xDennisf) • [👤 Perfil de LinkedIn](https://www.linkedin.com/in/dennis-fuentes-442065166/) • [✉️ Enviar un Correo](https://mail.google.com/mail/?view=cm&fs=1&to=dennisaroldo1@gmail.com&su=Contacto%20-%20Dennis%20Fuentes%20FullStack)

---

</div>

## 🌟 Descripción General

Este proyecto es un **portafolio web interactivo y nostálgico** construido con tecnologías web modernas (**React 19, TypeScript, Tailwind CSS y Web Audio API**) que rinde homenaje a la legendaria interfaz gráfica de usuario de **Windows 98**.

Ofrece **dos experiencias de navegación complementarias**:
1. **Vista Landing (One-Page Bento Grid)**: Una página de presentación estructurada que expone biografía, matriz de habilidades, experiencia laboral y un explorador de proyectos con estética Windows 98.
2. **Modo Escritorio OS Windows 98**: Un entorno virtual con ventanas arrastrables, redimensionables, minimizables, menú Start clásico, aplicaciones integradas (MS Paint, Explorador de proyectos, Bio, Contacto) y síntesis de sonido retro.

---

## ✨ Características Principales

### 🗂️ 1. Explorador de Proyectos (`Exploring - C:\Projects`)
- **Arquitectura de 2 paneles**: Árbol de carpetas por categorías (`Todos`, `Web`, `Fullstack`, `Diseño`) a la izquierda y tabla de archivos ejecutables (`.exe`, `.dll`, `.sys`) a la derecha.
- **Previsualización gráfica en vivo**: Visualizador gráfico ampliado con paletas de color retro y ficha técnica del proyecto seleccionado.
- **Escalable e intuitivo**: Capacidad ilimitada para agregar nuevos proyectos clasificados automáticamente.

### 📎 2. Asistente Clippy Interactivo y Persistente
- **Widget flotante global**: Acompaña al usuario en la esquina inferior derecha de la pantalla durante toda la navegación.
- **Diálogos contextuales**: Consejos diferenciados para la Vista Landing y para el Modo Escritorio OS.
- **Interactivo**: Botones para pasar de consejo, saltar directo al modo SO y sonido característico retro.

### 🔊 3. Motor de Efectos de Sonido Retro (Web Audio API)
- Síntesis de sonido en tiempo real en el navegador (sin depender de pesados archivos de audio externos).
- Clics de botones, sonidos de advertencia, dings de notificación y chimes de inicio sintetizados con osciladores Web Audio.
- Botón de control de volumen / silenciador accesible en todo momento.

### 🌐 4. Internacionalización Completa (i18n)
- Soporte nativo para **Español (`es`)** e **Inglés (`en`)**.
- Traducción instantánea y reactiva de todos los proyectos, descripciones, menús, botones y cuadros de diálogo sin recargar la página.

### 🎨 5. MS Paint Totalmente Funcional (Modo OS)
- Lienzo de dibujo HTML5 Canvas interactivo con selección de colores, grosor de pincel y goma de borrar.

### 📱 6. Diseño 100% Responsivo
- Adaptado con precisión para móviles, tablets y pantallas de escritorio ultra-panorámicas.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Core Frontend** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Herramienta de Build** | [Vite](https://vitejs.dev/) con HMR ultrarrápido |
| **Estilos & UI** | [Tailwind CSS](https://tailwindcss.com/), [98.css](https://jdan.github.io/98.css/), Vanilla CSS |
| **Motor de Audio** | [Web Audio API](https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API) nativo |
| **Internacionalización** | Sistema personalizado de Context & Hooks de i18n |
| **Control de Versiones** | Git & GitHub |

---

## 📁 Estructura del Proyecto

```text
portafolio/
├── public/                     # Recursos estáticos y favicon
├── src/
│   ├── apps/                   # Aplicaciones del Modo SO Windows 98
│   │   ├── about/              # App Sobre mí / Bio & Formación
│   │   ├── clippy/             # Asistente Clippy para OS
│   │   ├── contact/            # App de Contacto directo
│   │   ├── paint/              # Canvas interactivo de MS Paint
│   │   └── projects/           # Explorador y datos de proyectos
│   ├── components/
│   │   ├── landing/            # Landing Page One-Page Bento
│   │   │   └── LandingPage.tsx # Componente maestro de la Landing
│   │   ├── os/                 # Componentes del sistema operativo
│   │   │   ├── Desktop.tsx     # Escritorio e iconos
│   │   │   ├── Taskbar.tsx     # Barra de tareas y menú Inicio
│   │   │   └── WindowFrame.tsx # Ventanas arrastrables y redimensionables
│   │   └── ui/                 # Iconos y selectores de idioma
│   ├── config/                 # Registro de aplicaciones del SO
│   ├── context/                # Contextos de React (OSContext, LanguageContext)
│   ├── hooks/                  # Hooks personalizados (useSoundEffects, etc.)
│   ├── i18n/                   # Diccionarios de traducción (ES / EN)
│   ├── types/                  # Definiciones de TypeScript
│   ├── App.tsx                 # Enrutador y renderizador principal
│   └── main.tsx                # Punto de entrada de la aplicación
├── index.html                  # HTML base con fuentes retro
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración de TypeScript
└── vite.config.ts              # Configuración de Vite
```

---

## 🚀 Instalación y Ejecución Local

Para clonar y ejecutar este proyecto en tu entorno local, sigue estos sencillos pasos:

### 1. Clonar el repositorio
```bash
git clone https://github.com/xDennisf/portafolio_dennis-dev.git
cd portafolio_dennis-dev
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar el servidor de desarrollo
```bash
npm run dev
```
Abre tu navegador en `http://localhost:5173` para explorar el portafolio.

### 4. Compilar para producción
```bash
npm run build
```
Los archivos optimizados para producción se generarán en la carpeta `dist/`.

---

## 👤 Sobre el Desarrollador

**Dennis Fuentes**  
*Desarrollador FullStack Junior*

- 🐙 **GitHub**: [@xDennisf](https://github.com/xDennisf)
- 💼 **LinkedIn**: [Dennis Fuentes](https://www.linkedin.com/in/dennis-fuentes-442065166/)
- 📧 **Correo Electrónico**: [dennisaroldo1@gmail.com](mailto:dennisaroldo1@gmail.com)

---

## 📄 Licencia

Este proyecto se encuentra bajo la Licencia **MIT**. Consulta el archivo `LICENSE` para más información.

<div align="center">
  <sub>Construido con nostalgia retro y tecnología moderna por Dennis Fuentes © 2026.</sub>
</div>
