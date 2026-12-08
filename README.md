# AirControl SCL

Interfaz de control operacional para el Aeropuerto Internacional Arturo Merino Benítez (SCEL), Santiago de Chile. La aplicación reúne en un solo lugar el estado del aeropuerto, el tráfico aéreo, las operaciones en superficie y la información de vuelos.

El diseño sigue los lineamientos de **Material Design 3**: top app bar, primary tabs, tokens de color y tipografía, elevación, formas y estados de interacción, con tema claro y oscuro reales.

## Funcionalidades


- **Panel operacional**: indicadores clave, pistas activas, resumen del aeropuerto y actividad reciente.
- **Tráfico aéreo**: mapa interactivo (MapLibre GL) con panel lateral de capas y seguimiento de aeronaves provenientes del store de Redux.
- **Operaciones**: mapa de superficie con capas de pistas, calles de rodaje y plataformas.
- **Vuelos**: listado con búsqueda, filtros por estado y vista de detalle del vuelo.
- **Aeropuerto**: ficha técnica, pistas y ubicación del aeropuerto en el mapa.
- **Tema claro / oscuro / sistema** con persistencia en `localStorage` (`aircontrol-theme`) y sin destello al cargar.
- **Navegación adaptativa**: primary tabs en escritorio y drawer modal en pantallas menores a 840 px.
- **Reloj en vivo** con zona horaria `America/Santiago`.
- **Accesibilidad**: roles y etiquetas ARIA, foco visible, navegación por teclado, respeto por `prefers-reduced-motion`.

> Los datos de vuelos y de actividad del panel son de demostración. El mapa y la información estática del aeropuerto son reales.

## Stack

- React 18 + TypeScript
- Vite 5
- Redux Toolkit + React Redux
- MapLibre GL JS (estilos de OpenFreeMap)
- Material Symbols y tipografía Roboto
- CSS con tokens de Material Design 3

## Scripts

```bash
npm install
npm run dev         # servidor de desarrollo (puerto 3000)
npm run build       # build de producción
npm run preview     # previsualizar el build
npm run type-check  # verificación de tipos (tsc -b)
npm run lint        # ESLint
```

El build usa la base `/Aureon/` (GitHub Pages).

## Estructura

```
src/
├── app/          # store de Redux y tipos RootState/AppDispatch
├── components/
│   ├── atoms/      # Icon, Button, Badge, Chip, Typography, Divider, Tooltip…
│   ├── molecules/  # DataField, FlightStatus, LayerToggle, SearchField…
│   ├── organisms/  # AppShell, AppBar, PrimaryTabs, AppDrawer, mapas y paneles
│   ├── templates/  # composición de cada sección
│   └── pages/      # conexión con el store y estado local
├── data/         # datos del aeropuerto y vuelos de demostración
├── features/     # slices de Redux (aircraft, flights, map, infrastructure)
├── navigation/   # definición de secciones de la aplicación
├── theme/        # proveedor de tema claro/oscuro/sistema
├── index.css     # tokens, reset, tipografía y estilos de componentes
└── App.tsx       # composición de provider, tema y navegación
```

## Tema y color

La paleta parte de un azul aeronáutico (`#00639B`) y se materializa en variables `--md-sys-color-*` definidas en `src/index.css`. El tema oscuro se activa con `[data-theme='dark']` sobre `<html>`.

- `light`: fuerza el tema claro.
- `dark`: fuerza el tema oscuro.
- `system`: sigue la preferencia del sistema operativo.

La preferencia se guarda en `localStorage` y se aplica antes del primer render mediante un script inline en `index.html`.

## Mapas

El componente `AirportMap` usa MapLibre GL y cambia de estilo según el tema:

- Claro: `https://tiles.openfreemap.org/styles/positron`
- Oscuro: `https://tiles.openfreemap.org/styles/dark`

Incluye controles de zoom y recentrado, indicador de carga, manejo de errores de red y ajuste automático de tamaño con `ResizeObserver`.

## Datos

- `src/data/airport.ts`: información estática de SCEL.
- `src/data/demoFlights.ts`: vuelos de demostración.

El tráfico aéreo se alimenta de `features/aircraftSlice`. Si el store está vacío, la interfaz muestra un estado vacío honesto en lugar de datos inventados.
