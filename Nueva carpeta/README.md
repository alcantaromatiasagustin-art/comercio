# Mi Comercio — API local

Este proyecto es una demo completa de comercio electrónico local con:
- Catálogo ampliado de 80 productos.
- Filtros de búsqueda, categorías y ordenamiento.
- Carrito dinámico con ajustes de cantidad.
- Historial de pedidos persistente en el navegador.
- Vistas rápidas de producto y ofertas destacadas.

## Características

- Interfaz responsiva basada en HTML, CSS y JavaScript.
- Datos locales en `db.js` y enriquecimiento dinámico desde la API.
- API local en Express que ofrece:
  - `/api/products`
  - `/api/product/:id`
  - `/api/categories`
  - `/api/offers`
  - `/api/health`

## Uso

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor:

```bash
npm start
```

3. Abrir en el navegador:

http://localhost:3000/intentos.html

## Notas

- La página se conecta a la API local para obtener imágenes reales y precios actualizados, pero también funciona sin la API.
- El carrito y el historial se guardan automáticamente en `localStorage`.
- Si deseas ver los endpoints, prueba:
  - http://localhost:3000/api/products
  - http://localhost:3000/api/categories
  - http://localhost:3000/api/offers
  - http://localhost:3000/api/health
