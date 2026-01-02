# TechSolutions - Gestor de Posts

Una aplicación profesional y elegante para gestionar posts conectada a la API de JSONPlaceholder.

## Características

✓ **Crear Posts** - Agrega nuevos posts con título y contenido
✓ **Editar Posts** - Modifica posts existentes
✓ **Eliminar Posts** - Elimina posts con confirmación de seguridad
✓ **Filtrar Posts** - Busca posts por título o contenido en tiempo real
✓ **UI Profesional** - Diseño moderno, elegante y responsivo
✓ **Validación** - Validación de formularios con mensajes de error claros

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## Construcción

```bash
npm run build
```

Genera los archivos optimizados en la carpeta `dist/`

## Tecnologías Utilizadas

- **React 19** - Framework de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Bundler y servidor de desarrollo
- **CSS3** - Estilos modernos y animaciones
- **Fetch API** - Conexión con JSONPlaceholder API

## API

La aplicación se conecta a [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para:

- GET `/posts` - Obtener posts
- POST `/posts` - Crear un nuevo post
- PUT `/posts/:id` - Actualizar un post
- DELETE `/posts/:id` - Eliminar un post

## Estructura del Proyecto

```
src/
├── components/
│   ├── Header.tsx         # Encabezado de la aplicación
│   ├── PostForm.tsx       # Formulario para crear/editar posts
│   ├── SearchBar.tsx      # Barra de búsqueda
│   ├── PostList.tsx       # Lista de posts
│   └── PostCard.tsx       # Tarjeta individual de post
├── App.tsx                # Componente principal
├── App.css                # Estilos globales
├── index.css              # Variables CSS y estilos base
└── main.tsx               # Punto de entrada
```

## Características de Diseño

- Degradados lineales profesionales
- Animaciones suaves y transiciones
- Paleta de colores cuidadosamente seleccionada
- Sistema de espaciado de 8px
- Responsive design (funciona en móvil, tablet y desktop)
- Retroalimentación visual (hover states, loading states)
- Accesibilidad mejorada
