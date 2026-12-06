/* Counts taps on call, WhatsApp and email links for Google Tag Manager. Sends no phone numbers or addresses. */
(function (w, d) {
  w.dataLayer = w.dataLayer || [];
  d.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || el.nodeType !== 1 || !el.closest) return;
    var a = el.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var name = /^tel:/i.test(h) ? 'call_click'
      : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h) ? 'whatsapp_click'
      : /^mailto:/i.test(h) ? 'email_click' : '';
    if (name) w.dataLayer.push({ event: name, page_path: w.location.pathname });
  }, true);
})(window, document);
