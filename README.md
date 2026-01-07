# Sistema de Gestión de Pedidos ABC

Este proyecto es una aplicación web frontend desarrollada para la gestión administrativa de pedidos y usuarios. Implementada con Angular y diseñada siguiendo estándares profesionales de arquitectura y experiencia de usuario.

## Características Principales

- **Sistema de Autenticación:** Formulario de acceso con validaciones y manejo de sesiones.
- **Gestión de Roles:** Control de acceso diferenciado para administradores y usuarios estándar.
- **Interfaz Administrativa:** Módulos de Gestión de Pedidos, Usuarios, Reportes y Configuración.
- **Diseño Responsive:** Layout adaptado a dispositivos móviles, tablets y escritorio.
- **Modo Oscuro/Claro:** Implementación nativa mediante variables CSS y persistencia de tema.
- **Integración de API:** Consumo de servicios externos (PokéAPI) para demostración de manejo de datos asíncronos.
- **Estilos:** Implementación personalizada con CSS puro y sistema de diseño escalable.

## Requisitos Técnicos

- Node.js v22 o superior
- Angular CLI v21
- Docker (opcional para despliegue en contenedores)

## Instalación y Ejecución Local

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Iniciar servidor de desarrollo:
   ```bash
   npm run start
   ```
   La aplicación estará disponible en `http://localhost:4200`.

## Dockerización

La aplicación incluye soporte completo para Docker utilizando una construcción multi-etapa (multi-stage build) para optimizar el tamaño de la imagen y la seguridad en producción.

### Construcción de la Imagen

Desde la raíz del proyecto, ejecute:

```bash
docker build -t abc-order-management .
```

### Ejecución del Contenedor

Una vez construida la imagen, inicie el contenedor:

```bash
docker run -d -p 8080:80 abc-order-management
```

Acceda a la aplicación mediante `http://localhost:8080`.

### Uso de Docker Compose

Para una mayor facilidad en el despliegue, se incluye un archivo `docker-compose.yml`. Para iniciar la aplicación, ejecute:

```bash
docker-compose up -d --build
```

Esto construirá la imagen y levantará el contenedor en `http://localhost:8080` de forma automática.

## Estructura del Proyecto

- `src/app/core`: Servicios globales, modelos, guards e interceptores.
- `src/app/features`: Módulos funcionales de la aplicación (Orders, Users, Auth, Dashboard).
- `src/app/shared`: Componentes y utilidades reutilizables.
- `src/styles`: Sistema de diseño global basado en CSS moderno.

## Decisiones Técnicas

- **Angular Signals:** Se utiliza para el manejo reactivo del estado en servicios y componentes.
- **CSS Puro:** La totalidad de los estilos se ha implementado sin frameworks externos para demostrar el dominio de Flexbox, Grid y Variables CSS.
- **Nginx:** Se ha configurado como servidor de producción dentro de Docker para asegurar el correcto funcionamiento de las rutas Single Page Application (SPA).
