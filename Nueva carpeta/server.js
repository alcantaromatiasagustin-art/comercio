const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Datos de ejemplo generados dinámicamente para la API (imágenes y precio real)
const cities = ['Madrid','Barcelona','Valencia','Sevilla','Zaragoza','Málaga','Murcia','Palma','Bilbao','Alicante'];
const categories = ['Audio','Wearables','Accesorios','Moda','Fotografía','Gadgets','Gaming','Oficina','Aventura','Hogar','Cocina','Deportes','Belleza','Movilidad','Ocio','Servicios'];

function computeRealPrice(id) {
    // Precio determinista por id para no depender de aleatoriedad
    const base = 15 + id * 3.25;
    return Math.round(base * 100) / 100;
}

function buildProductApiEntry(id) {
    return {
        id,
        image: `https://picsum.photos/seed/product${id}/400/300`,
        realPrice: computeRealPrice(id),
        location: cities[(id - 1) % cities.length]
    };
}

app.use(express.static(path.join(__dirname, '.')));

// Endpoint que devuelve todos los productos con imagen y precio real
app.get('/api/products', (req, res) => {
    const list = Array.from({ length: 80 }, (_, i) => buildProductApiEntry(i + 1));
    res.json(list);
});

// Endpoint para un producto por id
app.get('/api/product/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!id || id < 1 || id > 80) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(buildProductApiEntry(id));
});

app.get('/api/categories', (req, res) => {
    res.json(categories);
});

app.get('/api/offers', (req, res) => {
    res.json([
        { title: 'Descuento de verano', text: '10% de descuento en accesorios seleccionados.' },
        { title: 'Envío gratis', text: 'Envíos gratuitos en compras mayores a $80.' },
        { title: 'Nuevos lanzamientos', text: 'Productos nuevos agregados cada semana.' },
        { title: 'Paga en cuotas', text: 'Hasta 3 cuotas sin interés en electrónicos seleccionados.' },
        { title: 'Regalo sorpresa', text: 'Compra 2 productos y recibe un obsequio especial.' },
    ]);
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, () => {
    console.log(`API & static server running at http://localhost:${PORT}/`);
});
