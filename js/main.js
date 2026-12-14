/**
 * Main JS — Minimarket Frescura
 * Sumaq Code Studio
 */

var $ = function (selector, scope) {
    return (scope || document).querySelector(selector);
};
var $$ = function (selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
};

/**
 * Construye un enlace de WhatsApp con mensaje prellenado.
 */
function buildWaLink(message) {
    var cfg = window.siteConfig || {};
    var text = message || (cfg.messages && cfg.messages.general) || 'Hola, deseo más información.';
    return 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(text);
}

/**
 * Aplica los enlaces de WhatsApp a todos los [data-wa] de un contenedor.
 * Se vuelve a llamar cada vez que el catálogo repinta contenido.
 */
function refreshWaLinks(scope) {
    var cfg = window.siteConfig || {};
    $$('[data-wa]', scope || document).forEach(function (el) {
        var type = el.getAttribute('data-wa');
        var message = (cfg.messages && cfg.messages[type]) || (cfg.messages && cfg.messages.general) || 'Hola.';
        el.setAttribute('href', buildWaLink(message));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
    });
}

document.addEventListener('DOMContentLoaded', init);

function init() {
    applyConfig();
    initHeader();
    initMobileMenu();
    initActiveNav();
    initStatus();
    initMap();
    initReveal();
    renderStats();
    refreshWaLinks(document);
    var year = document.getElementById('current-year');
    if (year) year.textContent = new Date().getFullYear();
}

/**
 * Vuelca site-config.js en los elementos del DOM.
 */
function applyConfig() {
    var cfg = window.siteConfig;
    if (!cfg) return;

    $$('[data-config]').forEach(function (el) {
        var key = el.getAttribute('data-config');
        if (cfg[key] != null) el.textContent = cfg[key];
    });

    $$('[data-phone-link]').forEach(function (el) {
        el.href = 'tel:' + cfg.phone;
    });

    $$('[data-email-link]').forEach(function (el) {
        el.href = 'mailto:' + cfg.email;
    });

    $$('[data-social]').forEach(function (el) {
        var platform = el.getAttribute('data-social');
        if (cfg.social && cfg.social[platform]) {
            el.href = cfg.social[platform];
        } else {
            el.hidden = true;
        }
    });

    var scheduleList = document.getElementById('schedule-list');
    if (scheduleList && cfg.schedule) {
        scheduleList.innerHTML = cfg.schedule.map(function (row) {
            return '<li><span>' + row[0] + '</span><span>' + row[1] + '</span></li>';
        }).join('');
    }

    var delivery = cfg.delivery || {};
    $$('[data-delivery]').forEach(function (el) {
        var key = el.getAttribute('data-delivery');
        if (key === 'fee') {
            el.textContent = delivery.freeFrom
                ? 'S/ ' + delivery.fee + ' · gratis desde S/ ' + delivery.freeFrom
                : 'S/ ' + delivery.fee;
        } else if (delivery[key] != null) {
            el.textContent = delivery[key];
        }
    });
}

/**
 * Estadísticas de la sección "Nosotros".
 */
function renderStats() {
    var wrap = document.getElementById('stats-row');
    var cfg = window.siteConfig;
    if (!wrap || !cfg || !cfg.stats) return;

    wrap.innerHTML = cfg.stats.map(function (stat) {
        return '<div class="stat"><strong>' + stat.value + '</strong><span>' + stat.label + '</span></div>';
    }).join('');
}

function initHeader() {
    var header = $('.site-header');
    if (!header) return;
    var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
    var toggle = $('.menu-toggle');
    var nav = $('.main-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('nav-open', open);
        if (open) {
            var first = nav.querySelector('a');
            if (first) first.focus({ preventScroll: true });
        }
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('is-open'));
    });

    $$('a', nav).forEach(function (link) {
        link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 980 && nav.classList.contains('is-open')) setOpen(false);
    });
}

/**
 * Resalta el enlace del menú según la sección visible.
 */
function initActiveNav() {
    var links = $$('.main-nav a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    var sections = links.map(function (link) {
        var id = link.getAttribute('href').slice(1);
        return document.getElementById(id);
    }).filter(Boolean);

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            links.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
}

/**
 * Calcula si el minimarket está abierto con el horario de la config.
 */
function initStatus() {
    var pill = document.getElementById('open-status');
    var cfg = window.siteConfig;
    if (!pill || !cfg || !cfg.hours) return;

    var now = limaNow();
    var day = now.day;
    var minutes = now.minutes;
    var today = cfg.hours[day] || [0, 0];
    var isOpen = today[0] && minutes >= today[0] * 60 && minutes < today[1] * 60;

    var label;
    if (isOpen) {
        label = 'Abierto ahora · hasta las ' + hourLabel(today[1]);
    } else {
        var next = nextOpening(cfg.hours, day, minutes);
        label = next ? 'Cerrado · abre ' + next.when + ' a las ' + hourLabel(next.hour) : 'Cerrado ahora';
    }

    pill.classList.toggle('is-closed', !isOpen);
    pill.innerHTML = '<span class="dot" aria-hidden="true"></span>' + label;
}

/**
 * Día y minutos actuales en Arequipa (America/Lima), sin importar la
 * zona horaria del visitante.
 */
function limaNow() {
    try {
        var parts = new Intl.DateTimeFormat('en-US', {
            timeZone: 'America/Lima',
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).formatToParts(new Date());

        var data = {};
        parts.forEach(function (part) { data[part.type] = part.value; });

        var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        return {
            day: days[data.weekday],
            minutes: (Number(data.hour) % 24) * 60 + Number(data.minute)
        };
    } catch (err) {
        var fallback = new Date();
        return {
            day: fallback.getDay(),
            minutes: fallback.getHours() * 60 + fallback.getMinutes()
        };
    }
}

function hourLabel(hour) {
    var suffix = hour >= 12 ? 'p.m.' : 'a.m.';
    var h = hour % 12;
    if (h === 0) h = 12;
    return h + ' ' + suffix;
}

function nextOpening(hours, today, minutes) {
    var names = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    for (var i = 0; i < 8; i++) {
        var day = (today + i) % 7;
        var range = hours[day] || [0, 0];
        if (!range[0]) continue;
        if (i === 0 && minutes >= range[0] * 60) continue;
        var when = i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + names[day];
        return { when: when, hour: range[0] };
    }
    return null;
}

function initMap() {
    var wrap = document.getElementById('map-wrap');
    var cfg = window.siteConfig;
    if (!wrap || !cfg || !cfg.mapEmbedUrl) return;

    wrap.innerHTML = '<iframe src="' + cfg.mapEmbedUrl + '" title="Ubicación de ' + cfg.businessName +
        '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';

    $$('[data-map-link]').forEach(function (el) {
        el.href = cfg.mapLink || cfg.mapEmbedUrl;
        el.target = '_blank';
        el.rel = 'noopener';
    });
}

/**
 * Animación de aparición al hacer scroll (respeta prefers-reduced-motion).
 */
function initReveal() {
    var nodes = $$('.reveal');
    if (!nodes.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
        nodes.forEach(function (node) { node.classList.add('is-visible'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    nodes.forEach(function (node) { observer.observe(node); });
}
