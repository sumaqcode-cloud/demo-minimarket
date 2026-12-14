/**
 * Contact JS — Minimarket Frescura
 * El formulario arma un pedido y lo envía por WhatsApp.
 */

document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    var cfg = window.siteConfig;
    if (!form || !cfg) return;

    var status = document.getElementById('form-status');
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var data = new FormData(form);
        var name = String(data.get('name') || '').trim();
        var phone = String(data.get('phone') || '').trim();
        var type = String(data.get('type') || 'Delivery').trim();
        var message = String(data.get('message') || '').trim();

        var text = [
            '*' + (cfg.messages.order || 'Hola, deseo realizar un pedido.') + '*',
            '',
            'Nombre: ' + name,
            'Teléfono: ' + phone,
            'Entrega: ' + type,
            '',
            '*Pedido:*',
            message
        ].join('\n');

        var url = window.buildWaLink(text);

        if (button) {
            button.disabled = true;
            button.classList.add('is-loading');
            setTimeout(function () {
                button.disabled = false;
                button.classList.remove('is-loading');
            }, 1400);
        }

        window.open(url, '_blank', 'noopener');

        if (status) {
            status.className = 'form-status is-ok';
            status.innerHTML = 'Abrimos WhatsApp con tu pedido. Si no se abrió, ' +
                '<a href="' + url + '" target="_blank" rel="noopener">haz clic aquí</a>.';
        }

        form.reset();
    });
});
