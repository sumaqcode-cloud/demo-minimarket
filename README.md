# Minimarket Frescura — Landing page

Landing page de una sola página para un minimarket de barrio ficticio en Arequipa. Todo el contenido se genera desde un único archivo de configuración y los pedidos se cierran por WhatsApp.

> **Aviso:** “Minimarket Frescura”, sus productos, marcas, precios y testimonios son ficticios. El proyecto es una demo de portafolio de **Sumaq Code Studio**.

## Características

- **Catálogo dinámico:** productos, categorías y promociones se dibujan desde `config/site-config.js`.
- **Arte vectorial propio:** cada producto se ilustra como bolsa, botella, lata o caja con su marca ficticia (`js/product-art.js`). No depende de fotos externas.
- **Buscador y filtros:** búsqueda por nombre/marca/descripción y filtro por categoría, sin recargar la página.
- **Carrito con pedido por WhatsApp:** guarda el carrito en `localStorage`, permite cambiar cantidades, elegir delivery o recojo y arma el mensaje completo con subtotal, envío y total.
- **Estado abierto/cerrado en vivo:** se calcula con el horario configurado (zona horaria de Perú).
- **Formulario de contacto:** valida los campos y envía el pedido a WhatsApp con un enlace de respaldo.
- **Mapa sin API key:** embed de OpenStreetMap con marcador y enlace “Cómo llegar” a Google Maps.
- **Diseño responsive:** menú móvil accesible, barra de acciones inferior en celular y botón flotante de WhatsApp en escritorio.
- **SEO y accesibilidad:** metadatos Open Graph, datos estructurados `GroceryStore`, HTML semántico, foco visible, `skip-link` y soporte para `prefers-reduced-motion`.

## Estructura del proyecto

```text
04-tienda-minimarket/
├── index.html              # Estructura y contenido base
├── config/
│   └── site-config.js      # Todos los datos editables del negocio
├── assets/
│   ├── logo/
│   │   └── favicon.svg
│   └── og-image.png        # Imagen para compartir en redes (1200 × 627)
├── css/
│   ├── style.css           # Sistema de diseño y estilos base
│   └── responsive.css      # Breakpoints (1080 / 980 / 768 / 700 / 620 / 480)
├── js/
│   ├── product-art.js      # Ilustraciones SVG e iconos
│   ├── cart.js             # Carrito + mensaje de WhatsApp
│   ├── main.js             # Header, horario, enlaces, reveal, stats
│   ├── catalog.js          # Categorías, productos, filtros, promos, testimonios
│   └── contact.js          # Formulario → WhatsApp
├── estructuras.txt
└── README.md
```

## Cómo personalizarlo

Casi todo se edita en **`config/site-config.js`**:

| Campo | Para qué sirve |
| --- | --- |
| `businessName`, `tagline`, `phone`, `whatsapp`, `email`, `address` | Datos del negocio. `whatsapp` va con código de país y sin espacios (`51945625991`). |
| `schedule` / `hours` | Texto del horario y horario en formato 24 h para el estado abierto/cerrado. |
| `delivery` | Tiempo, zona, pedido mínimo, costo de envío y monto para envío gratis. |
| `categories` | Categorías del catálogo (`id`, nombre, icono y colores). |
| `products` | Productos: `id`, nombre, marca, categoría, descripción, unidad, precio, `oldPrice`, `badge`, `featured` y estilo del arte (`art`, `color`, `colorLight`). |
| `promotions` | Tarjetas de ofertas (título, texto, badge, vigencia y tema). |
| `testimonials` | Opiniones de clientes (nombre, zona, texto, iniciales y color). |
| `stats` | Cifras de la sección “Nosotros”. |
| `messages` | Textos de los mensajes de WhatsApp. |

### Usar fotos reales

El arte SVG se usa por defecto. Para reemplazarlo por una foto, agrega el campo `image` al producto:

```js
{
    id: 'arroz-valle-dorado',
    // ...
    image: 'assets/images/products/arroz.jpg'
}
```

Si el archivo existe, la tarjeta y el carrito usan la foto; si no, se mantiene la ilustración. Se recomiendan imágenes cuadradas (800 × 800 px) con fondo claro.

## Ver la página

No necesita build ni servidor:

1. Abre `index.html` en el navegador, o
2. Sirve la carpeta para evitar restricciones de `file://`:

```bash
npx serve .
```

Las tipografías (Google Fonts) y el mapa (OpenStreetMap) requieren conexión a internet. El resto funciona sin conexión.

## Créditos

Diseñado y desarrollado por **Sumaq Code Studio**.
