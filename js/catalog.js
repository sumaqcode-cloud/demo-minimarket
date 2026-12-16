/**
 * Catalog JS — Minimarket Frescura
 * Categorías, productos, buscador, filtros y promociones.
 */

var catalogState = { filter: 'all', query: '' };
var catalogConfig = window.siteConfig || {};

document.addEventListener('DOMContentLoaded', function () {
    renderHeroArt();
    renderCategories();
    renderFilters();
    renderProducts();
    renderPromotions();
    renderTestimonials();
    initSearch();
    initProductActions();
});

function esc(value) {
    return window.ProductArt ? window.ProductArt.esc(value) : value;
}

function money(value) {
    return 'S/ ' + Number(value || 0).toFixed(2);
}

function icon(name, size) {
    return window.ProductArt ? window.ProductArt.icon(name, size) : '';
}

function productsIn(categoryId) {
    return (catalogConfig.products || []).filter(function (product) {
        return product.category === categoryId;
    });
}

function categoryName(id) {
    var category = (catalogConfig.categories || []).filter(function (cat) { return cat.id === id; })[0];
    return category ? category.name : id;
}

function productById(id) {
    return (catalogConfig.products || []).filter(function (product) { return product.id === id; })[0];
}

/**
 * Ilustración o foto del producto.
 */
function productMedia(product, className) {
    if (product.image) {
        return '<img src="' + esc(product.image) + '" alt="' + esc(product.name) +
            '" loading="lazy" decoding="async" width="400" height="400" class="' + (className || '') + '">';
    }
    return window.ProductArt.render(product);
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function renderHeroArt() {
    var container = document.getElementById('hero-art');
    if (!container) return;

    var featured = (catalogConfig.products || []).filter(function (product) { return product.featured; }).slice(0, 4);
    container.innerHTML = featured.map(function (product) {
        return '<div class="hero-art" style="--tint:' + (product.colorLight || '#f2f7f3') + '">' +
            productMedia(product) + '</div>';
    }).join('');
}

/* ------------------------------------------------------------------ */
/* Categorías                                                          */
/* ------------------------------------------------------------------ */

function renderCategories() {
    var container = document.getElementById('categories-list');
    if (!container) return;

    container.innerHTML = (catalogConfig.categories || []).map(function (cat) {
        var total = productsIn(cat.id).length;
        return '<a class="cat-card" href="#productos" data-cat="' + cat.id + '" style="--cat-bg:' + (cat.tint || '#eef7f1') + ';--cat-fg:' + (cat.color || '#1b5e3f') + '">' +
            (cat.photo ? '<span class="cat-photo"><img src="' + esc(cat.photo) + '" alt="" loading="lazy" width="480" height="360"><span class="cat-icon">' + icon(cat.icon, 22) + '</span></span>' : '<span class="cat-icon">' + icon(cat.icon, 24) + '</span>') +
            '<span class="cat-name">' + esc(cat.name) + '</span>' +
            '<span class="cat-count">' + total + ' producto' + (total === 1 ? '' : 's') + '</span>' +
            '<span class="cat-arrow">' + icon('arrow', 16) + '</span>' +
        '</a>';
    }).join('');

    container.addEventListener('click', function (event) {
        var card = event.target.closest('[data-cat]');
        if (!card) return;
        setFilter(card.getAttribute('data-cat'));
    });
}

/* ------------------------------------------------------------------ */
/* Filtros y buscador                                                  */
/* ------------------------------------------------------------------ */

function renderFilters() {
    var container = document.getElementById('filter-bar');
    if (!container) return;

    var buttons = ['<button type="button" class="filter-btn is-active" data-filter="all">Todos</button>'];
    (catalogConfig.categories || []).forEach(function (cat) {
        if (!productsIn(cat.id).length) return;
        buttons.push('<button type="button" class="filter-btn" data-filter="' + cat.id + '">' + esc(cat.name) + '</button>');
    });
    container.innerHTML = buttons.join('');

    container.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-filter]');
        if (btn) setFilter(btn.getAttribute('data-filter'));
    });
}

function setFilter(filter) {
    catalogState.filter = filter;
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-filter') === filter);
    });
    renderProducts();
}

function initSearch() {
    var input = document.getElementById('search-input');
    if (!input) return;

    var timer;
    input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
            catalogState.query = input.value.trim().toLowerCase();
            renderProducts();
        }, 120);
    });
}

/* ------------------------------------------------------------------ */
/* Productos                                                           */
/* ------------------------------------------------------------------ */

function renderProducts() {
    var container = document.getElementById('products-list');
    if (!container) return;

    var products = catalogConfig.products || [];
    var query = catalogState.query;

    var filtered = products.filter(function (product) {
        var matchesCategory = catalogState.filter === 'all' || product.category === catalogState.filter;
        if (!matchesCategory) return false;
        if (!query) return true;
        var haystack = (product.name + ' ' + product.brand + ' ' + product.description + ' ' + categoryName(product.category)).toLowerCase();
        return haystack.indexOf(query) !== -1;
    });

    var countNode = document.getElementById('products-count');
    if (countNode) {
        countNode.textContent = filtered.length + (filtered.length === 1 ? ' producto' : ' productos');
    }

    if (!filtered.length) {
        container.innerHTML = '<div class="empty-state">' +
            '<span class="empty-icon">' + icon('search', 26) + '</span>' +
            '<h3>No encontramos ese producto</h3>' +
            '<p>Prueba con otra palabra o revisa todas las categorías.</p>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-reset>Ver todo el catálogo</button>' +
        '</div>';
        return;
    }

    container.innerHTML = filtered.map(function (product) {
        var waMessage = (catalogConfig.messages && catalogConfig.messages.product || 'Hola, deseo consultar por el producto: ') +
            product.name + ' (' + product.unit + ')';
        var badge = product.badge
            ? '<span class="product-badge' + (product.badge.toLowerCase() === 'oferta' ? ' is-sale' : '') + '">' + esc(product.badge) + '</span>'
            : '';

        return '<article class="product-card">' +
            '<div class="product-media" style="--tint:' + (product.colorLight || '#f2f7f3') + '">' +
                badge +
                productMedia(product) +
            '</div>' +
            '<div class="product-body">' +
                '<span class="product-cat">' + esc(categoryName(product.category)) + '</span>' +
                '<h3 class="product-name">' + esc(product.name) + '</h3>' +
                '<p class="product-desc">' + esc(product.description) + '</p>' +
                '<div class="product-foot">' +
                    '<div class="price">' +
                        '<strong>' + money(product.price) + '</strong>' +
                        (product.oldPrice ? '<s>' + money(product.oldPrice) + '</s>' : '') +
                        '<span class="price-unit">/ ' + esc(product.unit) + '</span>' +
                    '</div>' +
                    '<div class="product-actions">' +
                        '<a class="icon-btn is-wa" href="' + buildWaLink(waMessage) + '" target="_blank" rel="noopener" aria-label="Consultar ' + esc(product.name) + ' por WhatsApp" title="Consultar por WhatsApp">' +
                            icon('whatsapp', 18) +
                        '</a>' +
                        '<button type="button" class="add-btn" data-add="' + esc(product.id) + '">' +
                            icon('plus', 16) + '<span>Agregar</span>' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</article>';
    }).join('');

    refreshWaLinks(container);
}

function initProductActions() {
    var container = document.getElementById('products-list');
    if (!container) return;

    container.addEventListener('click', function (event) {
        var reset = event.target.closest('[data-reset]');
        if (reset) {
            catalogState.filter = 'all';
            catalogState.query = '';
            var input = document.getElementById('search-input');
            if (input) input.value = '';
            document.querySelectorAll('.filter-btn').forEach(function (btn) {
                btn.classList.toggle('is-active', btn.getAttribute('data-filter') === 'all');
            });
            renderProducts();
            return;
        }

        var addBtn = event.target.closest('[data-add]');
        if (!addBtn) return;

        var product = productById(addBtn.getAttribute('data-add'));
        if (product && window.FrescuraCart) {
            window.FrescuraCart.add(product);
            addBtn.classList.add('is-added');
            setTimeout(function () { addBtn.classList.remove('is-added'); }, 900);
        }
    });
}

/* ------------------------------------------------------------------ */
/* Promociones                                                         */
/* ------------------------------------------------------------------ */

function renderPromotions() {
    var container = document.getElementById('promos-list');
    if (!container) return;

    var promos = catalogConfig.promotions || [];
    var section = document.querySelector('.promos-section');
    if (!promos.length) {
        if (section) section.hidden = true;
        return;
    }

    container.innerHTML = promos.map(function (promo) {
        return '<article class="promo-card promo-' + (promo.theme || 'green') + '">' +
            '<span class="promo-art" aria-hidden="true">' + icon('percent', 140) + '</span>' +
            '<span class="promo-badge">' + esc(promo.badge) + '</span>' +
            '<h3 class="promo-title">' + esc(promo.title) + '</h3>' +
            '<p class="promo-text">' + esc(promo.description) + '</p>' +
            '<span class="promo-meta">' + icon('clock', 14) + esc(promo.validUntil) + '</span>' +
            '<a class="promo-cta" data-wa="general" href="#">Pedir por WhatsApp' + icon('arrow', 16) + '</a>' +
        '</article>';
    }).join('');

    refreshWaLinks(container);
}

/* ------------------------------------------------------------------ */
/* Testimonios                                                         */
/* ------------------------------------------------------------------ */

function renderTestimonials() {
    var container = document.getElementById('testi-grid');
    if (!container) return;

    var items = catalogConfig.testimonials || [];
    container.innerHTML = items.map(function (item) {
        return '<article class="testi-card">' +
            '<span class="stars" aria-label="5 de 5 estrellas">★★★★★</span>' +
            '<p class="testi-text">&ldquo;' + esc(item.text) + '&rdquo;</p>' +
            '<div class="testi-author">' +
                '<span class="testi-avatar" style="background:' + (item.color || '#2d7a52') + '" aria-hidden="true">' + esc(item.initials) + '</span>' +
                '<div>' +
                    '<p class="testi-name">' + esc(item.name) + '</p>' +
                    '<p class="testi-zone">' + esc(item.zone) + '</p>' +
                '</div>' +
            '</div>' +
        '</article>';
    }).join('');
}
