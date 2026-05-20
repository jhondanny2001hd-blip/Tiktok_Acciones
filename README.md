# TikTok Live Manager 🎮

Una aplicación de escritorio interactiva construida con Electron, diseñada para conectar streams de TikTok Live (y otras plataformas en el futuro) con eventos interactivos, minijuegos (como BedrockBox o retos de Survival) y comandos de un servidor de Minecraft.

## Arquitectura del Proyecto

El proyecto ha sido diseñado pensando en la escalabilidad y la fácil lectura para futuros desarrolladores:

### 1. Backend (`src/main/`)
- **`index.js`**: El punto de entrada principal del proceso de Electron. Inicializa la ventana y carga todos los módulos.
- **`preload.js`**: El puente seguro (Context Bridge) entre el proceso de Node.js y la interfaz gráfica del usuario. Expone el objeto global `window.api`.
- **`ipc/`**: Contiene los controladores que escuchan las llamadas del frontend divididos por responsabilidad (`tiktokHandler.js`, `minecraftHandler.js`, etc.).

### 2. Frontend (`src/renderer/`)
- **`index.html`** / **`style.css`**: La interfaz gráfica de usuario.
- **`js/`**: El código lógico de la interfaz, estructurado en módulos ES6:
  - `main.js`: Inicializa todos los componentes de la interfaz.
  - `state.js`: Almacena las variables globales de estado compartidas entre los componentes.
  - `core/`: Utilidades principales (navegación y UI).
  - `features/`: Lógica de negocio específica para cada panel (TikTok, Minecraft, Plantillas, etc.).

### 3. Módulos Core (`src/`)
- **`minecraft/`**: Lógica de gestión del servidor de PaperMC y cliente RCON.
- **`tiktok/`**: Conexión y parseo de eventos usando `tiktok-live-connector`.
- **`events/`**: Motor de reglas que traduce un evento de TikTok en una acción (ej. un comando de Minecraft).
- **`stats/`**: Rastreador de estadísticas en tiempo real (Top gifters, viewers, likes).
- **`overlays/`**: Servidor Express integrado (`server.js`) y plantillas HTML diseñadas para ser importadas en OBS Studio como Browser Sources.

## Overlays para OBS

El sistema levanta automáticamente un servidor web en el puerto `3001` (por defecto). 
Todos los overlays incluyen el script centralizado `js/overlay-client.js` que mantiene una conexión constante vía WebSocket, permitiendo actualizaciones instantáneas sin recargar la fuente en OBS.

## Requisitos Previos

- **Node.js** (v18 o superior recomendado)
- **Java 21** (Requerido para iniciar el servidor de Minecraft PaperMC v1.21)

## Instalación y Ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```
3. Construir para producción (Windows):
   ```bash
   npm run build
   ```

---
*Diseñado para ser altamente modular, permitiendo agregar nuevas plataformas de streaming o nuevos modos de juego con un impacto mínimo en la base de código existente.*
