# ar-inventory

Prototipo de inventario con realidad aumentada: al apuntar la cámara a una imagen de referencia, aparece sobre ella una tarjeta con el producto, el stock y el pasillo. Si el stock cambia en la base, la tarjeta se actualiza sola.

**Estado:** prototipo. La escena está fijada a un solo producto (`PAL-001`).

## Cómo funciona

- `/`: cámara con seguimiento de imagen (MindAR + A-Frame) usando `public/targets.mind`.
- `/admin`: lista los productos y suma o resta stock.
- Los datos viven en una tabla `productos` de Supabase, con las columnas `id`, `sku`, `nombre`, `stock` y `pasillo`. La vista de cámara escucha los cambios en tiempo real.

## Ejecutarlo

```bash
npm install
cp .env.example .env.local   # completar con los datos de tu proyecto de Supabase
npm run dev
```

La cámara necesita `localhost` o HTTPS.

## Antes de publicarlo en un servidor

`/admin` no tiene inicio de sesión. Hay que agregar autenticación y reglas RLS en la tabla `productos`; sin eso, cualquiera puede cambiar el stock.

**Stack:** Next.js 16, React 19, TypeScript, A-Frame, MindAR, Supabase.
