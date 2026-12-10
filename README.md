# Pulso Abierto - Módulo 4

Aplicación web para consultar precios de Bitcoin, Ethereum y Solana en USD mediante CoinGecko, buscar y filtrar resultados, navegar al detalle y guardar favoritos.

Tecnologías: React, TypeScript, Vite, React Router, Zustand, Zod, Vitest y Testing Library.

## Instalación y ejecución

Se recomienda Node.js 22 LTS y npm. Desde la carpeta del proyecto:

```bash
npm ci
npm run dev
```

Abrir la dirección indicada por Vite (normalmente http://localhost:5173/).

## Pruebas y compilación

```bash
npm run test
npm run build
npm run preview
```

El preview utiliza el build de dist (normalmente http://localhost:4173/). No hay script de lint en este proyecto. Las pruebas usan respuestas simuladas, sin consultar la API real.

Si Node.js 26 presenta el error de localStorage, en CMD de Windows:

```cmd
set NODE_OPTIONS=--no-experimental-webstorage
npm run test
```

## Mejora de mantenibilidad

El botón de favoritos repetía la misma lógica en CoinCard y Detail. Se extrajo el componente FavoriteButton para reutilizar la selección y la acción de Zustand, manteniendo el texto, aria-pressed y el comportamiento original. La comprobación de regresiones queda pendiente de ejecutar las pruebas, el build y el recorrido listado-detalle-favoritos en esta versión.

## Comprobación funcional

1. Consultar precios reales sin parámetro demo.
2. Abrir el detalle de Bitcoin y regresar.
3. Marcar un favorito, cambiar de vista y recargar; desmarcar y recargar otra vez.
4. Escribir un solo carácter en la búsqueda y comprobar el mensaje de validación; buscar bitcoin y comprobar el resultado.
5. Revisar en escritorio y móvil (DevTools, Ctrl+Shift+M).
6. Repetir los recorridos en preview y en la URL publicada; revisar consola y red.

Para pruebas controladas: /?demo=result, /?demo=empty y /?demo=error. Estos datos son simulados. Los favoritos se guardan en localStorage con la clave pulso-abierto-favoritos.

## Publicación

Subir el código a GitHub sin node_modules ni dist. Importar el repositorio en Vercel con preset Vite, comando npm run build y directorio dist. No se requieren variables de entorno. vercel.json permite abrir y recargar las rutas de React Router directamente.

Repositorio GitHub: pendiente de publicación.

URL pública Vercel: pendiente de publicación.

## Verificación final

- Pruebas ejecutadas: pendientes en Módulo 4 (6 aprobadas en Módulo 3).
- Build generado correctamente: pendiente.
- Preview comprobado: pendiente.
- Despliegue realizado: pendiente.
- Fecha de verificación: pendiente.
