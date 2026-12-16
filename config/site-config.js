/**
 * Configuración del sitio — Minimarket Frescura (demo ficticia)
 * Sumaq Code Studio
 *
 * Todo lo editable está aquí: datos del negocio, horarios, categorías,
 * productos, promociones y testimonios. No hace falta tocar el HTML.
 *
 * Para usar fotos reales: agrega "image" a una categoría o producto y se
 * usará esa imagen en lugar de la ilustración vectorial.
 */
window.siteConfig = {
    businessName: 'Minimarket Frescura',
    tagline: 'Tu minimarket de barrio',
    claim: 'Frescura a domicilio',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'hola@frescura.pe',
    address: 'Av. Las Palmas 456, Arequipa',
    addressShort: 'Av. Las Palmas 456',
    city: 'Arequipa, Perú',

    // Mapa de Google (no requiere API key)
    mapEmbedUrl: 'https://maps.google.com/maps?q=Av.%20Las%20Palmas%20456%2C%20Arequipa%2C%20Per%C3%BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Av.+Las+Palmas+456%2C+Arequipa%2C+Per%C3%BA',

    schedule: [
        ['Lunes a sábado', '7:00 a.m. – 10:00 p.m.'],
        ['Domingos', '8:00 a.m. – 2:00 p.m.']
    ],
    scheduleSummary: 'Lun – Sáb: 7 a.m. – 10 p.m.',

    // Horario en formato 24h para calcular "Abierto / Cerrado" en vivo.
    // 0 = domingo, 1 = lunes ... 6 = sábado.
    hours: {
        0: [8, 14],
        1: [7, 22],
        2: [7, 22],
        3: [7, 22],
        4: [7, 22],
        5: [7, 22],
        6: [7, 22]
    },

    delivery: {
        time: '25 – 40 min',
        zone: 'Arequipa centro y alrededores',
        minimum: 15,
        fee: 3,
        freeFrom: 50
    },

    social: {
        facebook: 'https://facebook.com/minimarketfrescura',
        instagram: 'https://instagram.com/minimarketfrescura',
        tiktok: 'https://tiktok.com/@minimarketfrescura'
    },

    stats: [
        { value: '5+', label: 'años en el barrio' },
        { value: '1,200+', label: 'pedidos entregados' },
        { value: '4.9', label: 'de calificación' }
    ],

    aboutText: 'En Minimarket Frescura nos apasiona ofrecerte los mejores productos para tu hogar con la calidez de la atención vecinal. Desde hace más de 5 años somos el punto de confianza para las familias de la zona, garantizando frescura diaria en cada uno de nuestros productos.',

    footerText: 'Productos de calidad, frescura garantizada y atención cercana en cada compra. Pide por WhatsApp y recibe en casa.',

    categories: [
        { id: 'abarrotes', photo: 'assets/img/categorias/abarrotes.webp', name: 'Abarrotes', icon: 'bag', color: '#f5a524', tint: '#fdf3e0' },
        { id: 'bebidas', photo: 'assets/img/categorias/bebidas.webp', name: 'Bebidas', icon: 'bottle', color: '#2b6cb0', tint: '#e8f1fa' },
        { id: 'lacteos', photo: 'assets/img/categorias/lacteos.webp', name: 'Lácteos', icon: 'milk', color: '#3b82c4', tint: '#eaf2fb' },
        { id: 'limpieza', photo: 'assets/img/categorias/limpieza.webp', name: 'Limpieza', icon: 'spray', color: '#2c7a7b', tint: '#e6f4f4' },
        { id: 'snacks', photo: 'assets/img/categorias/snacks.webp', name: 'Snacks', icon: 'cookie', color: '#c05621', tint: '#fdf0e6' }
    ],

    products: [
        {
            id: 'arroz-valle-dorado',
            name: 'Arroz Extra Valle Dorado',
            brand: 'VALLE DORADO',
            category: 'abarrotes',
            description: 'Bolsa de 750 g. Grano largo seleccionado, ideal para el día a día.',
            unit: '750 g',
            price: 4.50,
            oldPrice: 5.20,
            art: 'bag',
            color: '#b7791f',
            colorLight: '#fdf3e0',
            badge: 'Más vendido',
            featured: true
        },
        {
            id: 'aceite-sol-andino',
            name: 'Aceite Sol Andino',
            brand: 'SOL ANDINO',
            category: 'abarrotes',
            description: 'Botella de 900 ml. Aceite vegetal 100% puro, sabor neutro.',
            unit: '900 ml',
            price: 11.20,
            art: 'bottle',
            color: '#d69e2e',
            colorLight: '#fdf6e3',
            featured: true
        },
        {
            id: 'atun-mar-azul',
            name: 'Atún Mar Azul',
            brand: 'MAR AZUL',
            category: 'abarrotes',
            description: 'Lata de 170 g en aceite. Listo para tus ensaladas y pastas.',
            unit: '170 g',
            price: 5.90,
            art: 'can',
            color: '#2b6cb0',
            colorLight: '#e8f1fa'
        },
        {
            id: 'fideos-la-espiga',
            name: 'Fideos La Espiga',
            brand: 'LA ESPIGA',
            category: 'abarrotes',
            description: 'Paquete de 500 g. Tallarín delgado de cocción rápida.',
            unit: '500 g',
            price: 3.20,
            art: 'bag',
            color: '#2f855a',
            colorLight: '#e8f5ee'
        },
        {
            id: 'fresca-cola',
            name: 'Fresca Cola 1.5 L',
            brand: 'FRESCA COLA',
            category: 'bebidas',
            description: 'Botella de 1.5 L. El sabor de siempre, bien helada.',
            unit: '1.5 L',
            price: 6.50,
            oldPrice: 7.50,
            art: 'bottle',
            color: '#c53030',
            colorLight: '#fdeaea',
            badge: 'Oferta',
            featured: true
        },
        {
            id: 'agua-pura-andina',
            name: 'Agua Pura Andina',
            brand: 'PURA ANDINA',
            category: 'bebidas',
            description: 'Botella de 625 ml. Agua mineral de manantial.',
            unit: '625 ml',
            price: 2.00,
            art: 'bottle',
            color: '#2c7a7b',
            colorLight: '#e6f4f4'
        },
        {
            id: 'leche-andina',
            name: 'Leche Andina Evaporada',
            brand: 'ANDINA',
            category: 'lacteos',
            description: 'Lata de 400 g. Leche evaporada entera, cremosa y rendidora.',
            unit: '400 g',
            price: 4.20,
            art: 'can',
            color: '#3b82c4',
            colorLight: '#eaf2fb',
            featured: true
        },
        {
            id: 'yogurt-cremoso',
            name: 'Yogurt Cremoso Fresa',
            brand: 'CREMOSO',
            category: 'lacteos',
            description: 'Botella de 1 L. Yogurt batido con pulpa de fresa.',
            unit: '1 L',
            price: 6.90,
            art: 'bottle',
            color: '#d53f8c',
            colorLight: '#fdeaf4'
        },
        {
            id: 'detergente-brillo-max',
            name: 'Detergente Brillo Max',
            brand: 'BRILLO MAX',
            category: 'limpieza',
            description: 'Bolsa de 800 g. Poder de limpieza con aroma fresco.',
            unit: '800 g',
            price: 8.90,
            art: 'bag',
            color: '#3182ce',
            colorLight: '#e7f1fb',
            badge: 'Nuevo'
        },
        {
            id: 'papas-crujientes',
            name: 'Papas Crujientes',
            brand: 'CRUJIENTES',
            category: 'snacks',
            description: 'Bolsa de 150 g. Papas fritas con sal de mar.',
            unit: '150 g',
            price: 5.50,
            art: 'bag',
            color: '#d69e2e',
            colorLight: '#fdf3e0'
        }
    ],

    promotions: [
        {
            title: 'Combo Desayuno',
            description: 'Leche Andina + Yogurt Cremoso con 15% de descuento.',
            badge: 'Ahorra S/ 1.60',
            validUntil: 'Válido hasta el domingo',
            theme: 'green'
        },
        {
            title: 'Delivery gratis',
            description: 'En pedidos mayores a S/ 50 dentro de Arequipa centro.',
            badge: 'Sin costo',
            validUntil: 'Todo el mes',
            theme: 'amber'
        },
        {
            title: '2 x 1 en snacks',
            description: 'Lleva dos bolsas de Papas Crujientes al precio de una.',
            badge: 'Solo hoy',
            validUntil: 'Hasta agotar stock',
            theme: 'terracotta'
        }
    ],

    testimonials: [
        {
            name: 'Rosa Medina',
            zone: 'Yanahuara',
            text: 'Hice el pedido por WhatsApp y en 20 minutos ya tenía todo en casa. Los precios son justos y siempre me atienden con una sonrisa.',
            initials: 'RM',
            color: '#2d7a52'
        },
        {
            name: 'Luis Quispe',
            zone: 'Cercado',
            text: 'Es mi minimarket de confianza. Siempre encuentro lo que necesito y si no lo tienen, me lo consiguen para el día siguiente.',
            initials: 'LQ',
            color: '#2b6cb0'
        },
        {
            name: 'Carmen Aparicio',
            zone: 'Miraflores',
            text: 'Me encanta que la fruta y la leche siempre estén frescas. Se nota que cuidan el detalle en cada producto.',
            initials: 'CA',
            color: '#b7791f'
        }
    ],

    messages: {
        general: 'Hola, deseo recibir información sobre sus productos.',
        order: 'Hola, deseo realizar un pedido a domicilio.',
        product: 'Hola, deseo consultar por el producto: ',
        cartIntro: 'Nuevo pedido desde la web'
    }
};
