# Apple Records - Frontend

Aplicación web para consultar y gestionar el catálogo musical
de Apple Records.

Proyecto final individual del curso de Programación y Desarrollo Web.

## Tecnologías

- JavaScript
- React
- React Router
- Vite
- Tailwind CSS
- Figma
- Vercel
- Git y GitHub

## Funcionalidades

- Visualización del catálogo de álbumes.
- Consulta por formato: Vinilo, CD y Casete.
- Visualización de detalles de cada álbum.
- Creación, edición y eliminación de álbumes.
- Gestión de ediciones, precios y stock.
- Indicador de productos agotados.
- Diseño responsive para ordenadores y móviles.
- Comunicación con una API REST.

## Diseño

El diseño se ha realizado previamente en Figma, utilizando
una identidad visual inspirada en Apple Records y The Beatles.

Las pantallas incluyen fondos de distintos colores y una
decoración inspirada en el paso de peatones de Abbey Road.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/carlosfercho677-alt/apple-records-frontend.git
cd apple-records-frontend/web
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` dentro de la carpeta `web`
a partir de `.env.example`.

```env
VITE_API_URL=https://apple-records-backend.onrender.com
```

## Ejecutar el proyecto

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

http://localhost:5173

## Generar la versión de producción

```bash
npm run build
```

## Rutas de navegación

| Ruta | Pantalla |
|------|----------|
| / | Catálogo principal |
| /formatos/:id | Álbumes por formato |
| /albums/nuevo | Crear álbum |
| /albums/:id | Detalle del álbum |
| /albums/:id/editar | Editar álbum |
| /albums/:id/ediciones/nueva | Añadir edición |
| /albums/:id/ediciones/:edicionId/editar | Editar edición |

## Componentes principales

- Catalogo.jsx
- TarjetaAlbum.jsx
- MenuFormatos.jsx
- PaginaFormato.jsx
- DetalleAlbum.jsx
- CrearAlbum.jsx
- EditarAlbum.jsx
- PaginaEdicion.jsx

El archivo `api.js` gestiona las peticiones al backend.

## Despliegue

El frontend está publicado en Vercel utilizando la rama main
y la carpeta web como directorio raíz.

El archivo `vercel.json` permite acceder directamente a las
rutas de React y recargarlas sin provocar errores 404.

## Metodología GitFlow

- main: versión estable.
- develop: rama de desarrollo.
- feature: nuevas funcionalidades.
- fix: corrección de errores.
- docs: documentación.

Los cambios se integran mediante Pull Requests.

## Enlaces del proyecto

- [Web publicada en Vercel](https://apple-records-frontend.vercel.app/)
- [Backend en Render](https://apple-records-backend.onrender.com)
- [Repositorio backend](https://github.com/carlosfercho677-alt/apple-records-backend)
- [Diseño en Figma](https://www.figma.com/design/VjVm48ARvHAitnkxSfmZs7/)
- [Diagrama DrawSQL](https://drawsql.app/teams/carlos-kc/diagrams/apple-records)

- [Tablero Kanban (GitHub Projects)](https://github.com/users/carlosfercho677-alt/projects/5/views/1)

## Autor
Carlos - Proyecto final individual de Desarrollo Web.