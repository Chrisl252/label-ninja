// Shared GA4 custom events for label-ninja.com. Loaded with: <script src="/js/analytics.js" defer></script>
// Relies on the inline gtag snippet already in <head>. Never throws, never blocks the tools.
(function () {
  'use strict';
  function send(name, params) {
    try {
      if (typeof window.gtag !== 'function') return;
      window.gtag('event', name, params || {});
    } catch (e) { /* analytics must never break the page */ }
  }
  function page() { return location.pathname; }

  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('a,button') : null;
    if (!t) return;
    var id = t.id || '';

    // Shipping converter: PDF download and print
    if (id === 'lc-download') {
      send('file_download', { file_extension: 'pdf', link_id: id, tool: 'shipping-label-to-4x6', page_path: page() });
      send('tool_complete', { tool: 'shipping-label-to-4x6', page_path: page() });
      return;
    }
    if (id === 'lc-print') {
      send('tool_complete', { tool: 'shipping-label-to-4x6', action: 'print', page_path: page() });
      return;
    }

    // Any other PDF download link or button labelled as a download
    var href = t.getAttribute('href') || '';
    var isDl = t.hasAttribute('download') || /\.pdf($|\?)/i.test(href) || /^\s*download/i.test(t.textContent || '');
    if (isDl && t.tagName === 'A' || (t.tagName === 'BUTTON' && /^\s*download/i.test(t.textContent || ''))) {
      send('file_download', { file_extension: 'pdf', link_id: id || undefined, link_text: (t.textContent || '').trim().slice(0, 60), page_path: page() });
    }

    // Whatnot preset selection
    if (t.hasAttribute('data-preset') || /whatnot/i.test(id) && /preset/i.test(id)) {
      send('whatnot_preset', { preset: t.getAttribute('data-preset') || id, page_path: page() });
    }

    // Outbound printer / shopping / spec links
    if (t.tagName === 'A' && /^https?:/i.test(href)) {
      var host = '';
      try { host = new URL(href).hostname; } catch (e) { return; }
      if (host && host !== location.hostname) {
        var card = t.closest('[data-printer-id]');
        send('outbound_printer_click', {
          link_domain: host,
          link_type: t.getAttribute('data-affiliate') ? 'affiliate_' + t.getAttribute('data-affiliate') : 'spec',
          printer_id: card ? card.getAttribute('data-printer-id') : undefined,
          page_path: page()
        });
      }
    }
  }, true);

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el && el.id === 'lc-preset') send('whatnot_preset', { preset: el.value, source: 'converter_preset', page_path: page() });
  }, true);
})();
