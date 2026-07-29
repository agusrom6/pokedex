# Pokédex

Aplicación web moderna con React y Tailwind CSS que consume la PokéAPI para explorar Pokémon con una interfaz oscura estilo Pokédex futurista.

## Tecnologías

- **React** – UI con hooks y componentes funcionales
- **Tailwind CSS v4** – Estilos utilitarios con tema personalizado
- **PokéAPI** – API REST con datos de Pokémon
- **Intersection Observer** – Scroll infinito nativo sin librerías externas

## Funcionalidades

- **Scroll infinito** – Carga automática en lotes de 50 al alcanzar el final de la página
- **Búsqueda** – Filtrado instantáneo por nombre sobre todos los Pokémon cargados
- **Filtro por tipo** – Botones horizontales con 18 tipos + opción "all"
- **Skeletons** – Estado de carga inicial con placeholders animados
- **Manejo de errores** – Mensaje amigable con botón de reintento
- **Diseño responsive** – Grilla adaptable: 1 columna mobile hasta 6 columnas en pantallas grandes

## Estilo

- Tema oscuro (#111) con grilla sutil de fondo
- Acento amarillo dorado (#E8D65B) con efectos de glow
- Tarjetas con bordes dorados, esquinas redondeadas (16px) y hover con escala + glow
- Tipografía Inter + fuente display Pokémon en el título
- Animaciones suaves: fade-in, glow pulse, hover transitions

## Arquitectura

```
src/
├── hooks/
│   └── usePokemonInfinite.js   # Hook de fetching con scroll infinito
├── components/
│   ├── PokemonCard.jsx          # Tarjeta individual con skeleton
│   └── Search.jsx               # Buscador con glow en focus
├── App.jsx                      # Layout, filtros, grilla, observer
├── index.css                    # Tema, animaciones, grid background
└── main.jsx                     # Entry point
```

## Scripts

```bash
npm run dev      # Entorno de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # ESLint
```
