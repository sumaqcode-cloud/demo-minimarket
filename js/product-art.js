/**
 * Product Art — ilustraciones vectoriales de productos e iconos
 * Sumaq Code Studio
 *
 * Genera envases (bolsa, botella, lata, caja) a partir de los datos del
 * producto en site-config.js. Si un producto tiene "image", catalog.js
 * usará la foto y no esta ilustración.
 */
(function () {
    'use strict';

    var FONT = "'Plus Jakarta Sans', 'DM Sans', sans-serif";
    var uid = 0;

    var ICONS = {
        bag: '<path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
        bottle: '<path d="M10 3h4v3.5L15.5 9v11a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V9L10 6.5V3Z"/><path d="M8.5 12h7"/>',
        milk: '<path d="M8 3h8v3l2 3v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9l2-3V3Z"/><path d="M6 9h12"/>',
        spray: '<path d="M9 9h5v11H9z"/><path d="M9 9V7h3"/><path d="M12 7l3-2h2"/><path d="M17 5v2"/>',
        cookie: '<path d="M20.5 12A8.5 8.5 0 1 1 12 3.5a3 3 0 0 0 3 3 3 3 0 0 0 3 3 2.5 2.5 0 0 1 2.5 2.5Z"/><circle cx="9" cy="10" r=".7"/><circle cx="12" cy="15" r=".7"/><circle cx="15" cy="11" r=".7"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        minus: '<path d="M5 12h14"/>',
        trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13"/>',
        x: '<path d="M6 6l12 12M18 6L6 18"/>',
        percent: '<path d="M19 5L5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
        check: '<path d="M20 6L9 17l-5-5"/>',
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        star: '<path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 3Z"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2.2Z"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
        cart: '<circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M3 4h2l2.4 11h11L21 7H6"/>',
        instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>',
        facebook: '<path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
        tiktok: '<path d="M14 3v11a4 4 0 1 1-3-3.9"/><path d="M14 3c.5 2.5 2 4 4.5 4.3"/>',
        whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35M12.05 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.5-5.26C2.18 6.45 6.62 2 12.06 2c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4"/>'
    };

    var FILLED = { whatsapp: true, star: true };

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function hexToRgb(hex) {
        var h = String(hex || '#1b5e3f').replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var n = parseInt(h, 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function shade(hex, pct) {
        var c = hexToRgb(hex);
        var t = pct < 0 ? 0 : 255;
        var p = Math.abs(pct) / 100;
        var r = Math.round((t - c.r) * p + c.r);
        var g = Math.round((t - c.g) * p + c.g);
        var b = Math.round((t - c.b) * p + c.b);
        return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function icon(name, size, className) {
        var path = ICONS[name] || '';
        var filled = !!FILLED[name];
        var paint = filled
            ? 'fill="currentColor" stroke="none"'
            : 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
        return '<svg class="ico ' + (className || '') + '" width="' + (size || 20) + '" height="' + (size || 20) +
            '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + paint + '>' + path + '</svg>';
    }

    function label(x, y, w, h, brand, unit, accent) {
        var cx = x + w / 2;
        return '' +
            '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#ffffff" opacity=".96"/>' +
            '<text x="' + cx + '" y="' + (y + h * 0.42) + '" text-anchor="middle" font-family="' + FONT +
            '" font-size="9" font-weight="800" fill="#1f2d27" xml:space="preserve" textLength="' + Math.max(12, w - 14) +
            '" lengthAdjust="spacingAndGlyphs">' + esc(brand) + '</text>' +
            '<text x="' + cx + '" y="' + (y + h * 0.68) + '" text-anchor="middle" font-family="' + FONT +
            '" font-size="7" font-weight="600" fill="#71807a" textLength="' + Math.max(10, Math.min(w - 18, 30)) +
            '" lengthAdjust="spacingAndGlyphs">' + esc(unit) + '</text>' +
            '<rect x="' + (cx - 11) + '" y="' + (y + h * 0.8) + '" width="22" height="3" rx="1.5" fill="' + accent + '"/>';
    }

    function bag(p, gid) {
        var dark = shade(p.color, -20);
        return '' +
            '<path d="M62 50h76a6 6 0 0 1 6 6v104a10 10 0 0 1-10 10H66a10 10 0 0 1-10-10V56a6 6 0 0 1 6-6z" fill="url(#' + gid + ')"/>' +
            '<rect x="58" y="42" width="84" height="10" rx="4" fill="' + dark + '"/>' +
            '<path d="M66 50h68" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>' +
            '<path d="M70 62c14 6 46 6 60 0" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>' +
            label(70, 92, 60, 46, p.brand || '', p.unit || '', p.color) +
            '<path d="M70 150c14 5 46 5 60 0" stroke="rgba(0,0,0,.12)" stroke-width="2" fill="none"/>';
    }

    function bottle(p, gid) {
        var dark = shade(p.color, -22);
        return '' +
            '<rect x="88" y="28" width="24" height="16" rx="4" fill="' + dark + '"/>' +
            '<rect x="92" y="42" width="16" height="9" fill="' + dark + '" opacity=".85"/>' +
            '<path d="M84 51h32l8 19v82a12 12 0 0 1-12 12H88a12 12 0 0 1-12-12V70z" fill="url(#' + gid + ')"/>' +
            '<path d="M80 70v82" stroke="rgba(255,255,255,.3)" stroke-width="5" stroke-linecap="round"/>' +
            label(74, 96, 52, 52, p.brand || '', p.unit || '', p.color);
    }

    function can(p, gid) {
        var dark = shade(p.color, -24);
        return '' +
            '<ellipse cx="100" cy="56" rx="34" ry="8" fill="' + dark + '"/>' +
            '<rect x="66" y="56" width="68" height="92" fill="url(#' + gid + ')"/>' +
            '<ellipse cx="100" cy="148" rx="34" ry="8" fill="' + dark + '"/>' +
            '<ellipse cx="100" cy="56" rx="24" ry="5" fill="rgba(255,255,255,.32)"/>' +
            '<rect x="66" y="66" width="68" height="4" fill="rgba(255,255,255,.25)"/>' +
            label(70, 88, 60, 48, p.brand || '', p.unit || '', p.color);
    }

    function box(p, gid) {
        var dark = shade(p.color, -22);
        var top = shade(p.color, 22);
        return '' +
            '<path d="M64 66l16-16h64l-16 16z" fill="' + top + '"/>' +
            '<rect x="64" y="66" width="64" height="90" fill="url(#' + gid + ')"/>' +
            '<path d="M128 66l16-16v90l-16 16z" fill="' + dark + '"/>' +
            label(72, 92, 48, 46, p.brand || '', p.unit || '', p.color);
    }

    var SHAPES = { bag: bag, bottle: bottle, can: can, box: box };

    function render(product) {
        var p = product || {};
        var id = 'pa' + (++uid);
        var c = p.color || '#1b5e3f';
        var light = p.colorLight || '#e8f5ee';
        var kind = SHAPES[p.art] ? p.art : 'bag';
        var defs = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="' + shade(c, 24) + '"/>' +
            '<stop offset="1" stop-color="' + shade(c, -16) + '"/>' +
            '</linearGradient></defs>';

        return '<svg class="art" viewBox="0 0 200 200" role="img" aria-label="' + esc(p.name || 'Producto') + '" xmlns="http://www.w3.org/2000/svg">' +
            defs +
            '<ellipse cx="100" cy="177" rx="52" ry="8" fill="' + shade(light, -18) + '" opacity=".55"/>' +
            SHAPES[kind](p, id) +
            '</svg>';
    }

    window.ProductArt = { render: render, icon: icon, esc: esc, shade: shade };
})();
