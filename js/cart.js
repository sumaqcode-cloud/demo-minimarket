/**
 * Cart — carrito de compras con pedido por WhatsApp
 * Sumaq Code Studio
 *
 * Guarda el carrito en localStorage, lo dibuja en el drawer y arma el
 * mensaje final de WhatsApp con productos, cantidades y total.
 */
(function () {
    'use strict';

    var KEY = 'frescura_cart_v1';
    var cfg = window.siteConfig || {};
    var items = load();
    var mode = 'delivery';

    function load() {
        try {
            var raw = localStorage.getItem(KEY);
            var data = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(data)) return [];
            return data.filter(function (item) {
                return item && item.id && item.name;
            }).map(function (item) {
                return {
                    id: String(item.id),
                    name: String(item.name),
                    price: Number(item.price) || 0,
                    qty: Math.max(1, Math.floor(Number(item.qty)) || 1),
                    unit: item.unit || '',
                    art: item.art || 'bag',
                    color: item.color || '#1b5e3f',
                    colorLight: item.colorLight || '#e8f5ee',
                    brand: item.brand || '',
                    image: item.image || ''
                };
            });
        } catch (err) {
            return [];
        }
    }

    function save() {
        try {
            localStorage.setItem(KEY, JSON.stringify(items));
        } catch (err) { /* modo privado */ }
    }

    function money(value) {
        return 'S/ ' + Number(value || 0).toFixed(2);
    }

    function subtotal() {
        return items.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
    }

    function count() {
        return items.reduce(function (sum, item) { return sum + item.qty; }, 0);
    }

    function deliveryFee() {
        if (mode !== 'delivery' || !items.length) return 0;
        var freeFrom = Number(cfg.delivery && cfg.delivery.freeFrom) || 50;
        return subtotal() >= freeFrom ? 0 : Number(cfg.delivery && cfg.delivery.fee) || 0;
    }

    function total() {
        return subtotal() + deliveryFee();
    }

    function find(id) {
        return items.filter(function (item) { return item.id === id; })[0];
    }

    function add(product) {
        var existing = find(product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: Number(product.price) || 0,
                qty: 1,
                unit: product.unit || '',
                art: product.art || 'bag',
                color: product.color || '#1b5e3f',
                colorLight: product.colorLight || '#e8f5ee',
                brand: product.brand || '',
                image: product.image || ''
            });
        }
        save();
        render();
        open();
    }

    function setQty(id, delta) {
        var item = find(id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            items = items.filter(function (it) { return it.id !== id; });
        }
        save();
        render();
    }

    function remove(id) {
        items = items.filter(function (item) { return item.id !== id; });
        save();
        render();
    }

    function clear() {
        items = [];
        save();
        render();
    }

    function media(item) {
        if (item.image) {
            return '<img src="' + item.image + '" alt="" loading="lazy">';
        }
        if (window.ProductArt) {
            return window.ProductArt.render(item);
        }
        return '';
    }

    function render() {
        var list = document.getElementById('cart-items');
        var badgeNodes = document.querySelectorAll('[data-cart-count]');
        var n = count();

        badgeNodes.forEach(function (node) {
            node.textContent = n;
            node.classList.toggle('is-empty', n === 0);
        });

        var empty = document.getElementById('cart-empty');
        var foot = document.getElementById('cart-foot');
        if (empty) empty.hidden = n > 0;
        if (foot) foot.hidden = n === 0;

        if (!list) return;

        list.hidden = !items.length;

        if (!items.length) {
            list.innerHTML = '';
            return;
        }

        list.innerHTML = items.map(function (item) {
            return '<div class="cart-item" data-id="' + item.id + '">' +
                '<div class="cart-item-media" style="--tint:' + item.colorLight + '">' + media(item) + '</div>' +
                '<div class="cart-item-info">' +
                    '<p class="cart-item-name">' + escapeHtml(item.name) + '</p>' +
                    '<p class="cart-item-price">' + money(item.price) + ' · ' + escapeHtml(item.unit) + '</p>' +
                    '<div class="qty">' +
                        '<button type="button" data-qty="-1" aria-label="Quitar una unidad">' + icon('minus', 14) + '</button>' +
                        '<span>' + item.qty + '</span>' +
                        '<button type="button" data-qty="1" aria-label="Agregar una unidad">' + icon('plus', 14) + '</button>' +
                    '</div>' +
                '</div>' +
                '<button type="button" class="cart-remove" data-remove aria-label="Eliminar producto">' + icon('trash', 16) + '</button>' +
            '</div>';
        }).join('');

        var sub = document.getElementById('cart-subtotal');
        var fee = document.getElementById('cart-delivery');
        var tot = document.getElementById('cart-total');
        var feeLabel = document.getElementById('cart-delivery-label');

        if (sub) sub.textContent = money(subtotal());
        if (fee) fee.textContent = mode === 'delivery' ? (deliveryFee() ? money(deliveryFee()) : 'Gratis') : '—';
        if (feeLabel) feeLabel.textContent = mode === 'delivery' ? 'Delivery' : 'Recojo en tienda';
        if (tot) tot.textContent = money(total());
    }

    function icon(name, size) {
        return window.ProductArt ? window.ProductArt.icon(name, size) : '';
    }

    function escapeHtml(value) {
        return window.ProductArt ? window.ProductArt.esc(value) : value;
    }

    function open() {
        var drawer = document.getElementById('cart-drawer');
        var overlay = document.getElementById('cart-overlay');
        if (!drawer) return;
        drawer.classList.add('is-open');
        drawer.removeAttribute('aria-hidden');
        if (overlay) overlay.classList.add('is-open');
        document.body.classList.add('cart-open');
        var closeBtn = drawer.querySelector('[data-cart-close]');
        if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function close() {
        var drawer = document.getElementById('cart-drawer');
        var overlay = document.getElementById('cart-overlay');
        if (!drawer) return;
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        if (overlay) overlay.classList.remove('is-open');
        document.body.classList.remove('cart-open');
    }

    function buildMessage() {
        var nameInput = document.getElementById('cart-name');
        var addressInput = document.getElementById('cart-address');
        var name = nameInput ? nameInput.value.trim() : '';
        var address = addressInput ? addressInput.value.trim() : '';
        var intro = (cfg.messages && cfg.messages.cartIntro) || 'Nuevo pedido desde la web';

        var lines = items.map(function (item, index) {
            return (index + 1) + '. ' + item.name + ' x' + item.qty + ' — ' + money(item.price * item.qty);
        });

        var message = ['*' + intro + ' — ' + (cfg.businessName || 'Minimarket') + '*', '']
            .concat(lines)
            .concat([
                '',
                'Subtotal: ' + money(subtotal()),
                mode === 'delivery'
                    ? 'Delivery: ' + (deliveryFee() ? money(deliveryFee()) : 'Gratis')
                    : 'Entrega: recojo en tienda',
                '*Total: ' + money(total()) + '*'
            ]);

        if (name) message.push('', 'Nombre: ' + name);
        if (address) message.push((mode === 'delivery' ? 'Dirección: ' : 'Nota: ') + address);

        return message.join('\n');
    }

    function checkout() {
        if (!items.length) return;
        var url = window.buildWaLink ? window.buildWaLink(buildMessage()) : '#';
        window.open(url, '_blank', 'noopener');
    }

    function init() {
        var list = document.getElementById('cart-items');
        if (list) {
            list.addEventListener('click', function (event) {
                var row = event.target.closest('.cart-item');
                if (!row) return;
                var id = row.getAttribute('data-id');
                var qtyBtn = event.target.closest('[data-qty]');
                if (qtyBtn) {
                    setQty(id, Number(qtyBtn.getAttribute('data-qty')));
                    return;
                }
                if (event.target.closest('[data-remove]')) remove(id);
            });
        }

        document.querySelectorAll('[data-cart-open]').forEach(function (btn) {
            btn.addEventListener('click', function (event) {
                event.preventDefault();
                open();
            });
        });

        document.querySelectorAll('[data-cart-close]').forEach(function (btn) {
            btn.addEventListener('click', close);
        });

        var overlay = document.getElementById('cart-overlay');
        if (overlay) overlay.addEventListener('click', close);

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') close();
        });

        document.querySelectorAll('[data-mode]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                mode = btn.getAttribute('data-mode');
                document.querySelectorAll('[data-mode]').forEach(function (b) {
                    b.classList.toggle('is-active', b === btn);
                    b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
                });
                var addressField = document.getElementById('cart-address-field');
                var address = document.getElementById('cart-address');
                if (addressField) addressField.hidden = mode === 'pickup';
                if (address) {
                    address.placeholder = mode === 'delivery'
                        ? 'Calle, número y referencia'
                        : 'Alguna indicación para tu recojo';
                }
                render();
            });
        });

        var checkoutBtn = document.getElementById('cart-checkout');
        if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);

        render();
    }

    window.FrescuraCart = {
        add: add,
        remove: remove,
        clear: clear,
        open: open,
        close: close,
        count: count,
        subtotal: subtotal,
        total: total,
        items: function () { return items.slice(); }
    };

    document.addEventListener('DOMContentLoaded', init);
})();
