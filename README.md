# Pulso Abierto - Módulo 4

Pulso Abierto es una aplicación web que permite consultar los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses mediante la API de CoinGecko.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Zustand
- React Router
- Zod
- Vitest
- Testing Library

## Funcionalidades

- Consulta de precios.
- Búsqueda por nombre o símbolo.
- Filtrado de criptomonedas.
- Navegación entre listado y detalle.
- Selección y persistencia de favoritos.
- Manejo de estados de carga, resultados y errores.
- Reintento de consultas.

## Instalación y ejecución

Instalar las dependencias:

`npm install`

Ejecutar el proyecto:

`npm run dev`

Ejecutar las pruebas:

`npm run test`

Generar la versión de producción:

`npm run build`

Visualizar la versión de producción localmente:

`npm run preview`

## Refactorización

Se creó el componente FavoriteButton.tsx para reutilizar el botón de favoritos en el listado y en la página de detalle. Esto permite reducir la duplicación de código y facilitar su mantenimiento sin modificar el diseño original.

## Enlaces

Repositorio de GitHub:
https://github.com/brayanlucaschoque-afk/pulso_abierto_

Aplicación publicada:
https://pulso-abierto-three-wheat.vercel.app/

## Verificación final

Fecha: 10/12/2026.

- Pruebas automatizadas: 6 de 6 aprobadas.
- Build productivo: generado correctamente.
- Preview: servidor iniciado correctamente en el puerto 4173.
- Repositorio público: creado correctamente en GitHub.
- Despliegue en Vercel: realizado correctamente.
- Página principal: respuesta HTTP 200.
- Ruta de detalle de Bitcoin: respuesta HTTP 200, sin error 404 del servidor.
- Comprobación interactiva en producción: pendiente de verificación manual.
- Pruebas ejecutadas: pendientes en Módulo 4 (6 aprobadas en Módulo 3).
- Build generado correctamente: pendiente.
- Preview comprobado: pendiente.
- Despliegue realizado: pendiente.
- Fecha de verificación: pendiente.
