/* Optional Google Analytics 4; no Google request before affirmative consent.
   The consent choice itself is managed by ad-measurement.js, which calls
   window.alphaAnalytics.enable() or .disable(). Load this file before it. */
(function () {
  'use strict';
  // GA4 Measurement ID (Admin > Data streams > alpha-metrics.ai). Until a real
  // ID is set, nothing is loaded or sent.
  var GA_ID = 'G-6NKCMKW89Y';
  var configured = /^G-[A-Z0-9]{6,}$/.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX';
  var SERVICES = {
    'market-research': 'Market research',
    'ai-advertising': 'AI advertising',
    'ai-consulting': 'AI consulting',
    'ai-training': 'AI training'
  };
  var allowed = false, loaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function serviceName() {
    var page = location.pathname.split('/').pop().replace(/\.html$/, '');
    return SERVICES[page] || null;
  }
  function send(name, params) {
    if (!allowed || !loaded) return;
    try { gtag('event', name, params || {}); }
    catch (e) { /* analytics must not interfere with the site */ }
  }
  function load() {
    if (loaded) return;
    loaded = true;
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var sdk = document.createElement('script');
    sdk.async = true;
    sdk.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(sdk);
    var service = serviceName();
    if (service) send('view_service', {service_name: service});
  }
  function clearCookies() {
    var host = location.hostname, domains = ['', host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (part) {
      var name = part.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; Path=/' + (d ? '; Domain=' + d : '') + '; SameSite=Lax; Secure';
      });
    });
  }

  function enable() {
    allowed = true;
    if (!configured) return;
    window['ga-disable-' + GA_ID] = false;
    if (loaded) gtag('consent', 'update', {analytics_storage: 'granted'});
    else load();
  }
  function disable() {
    allowed = false;
    if (configured) {
      window['ga-disable-' + GA_ID] = true;
      if (loaded) gtag('consent', 'update', {analytics_storage: 'denied'});
    }
    clearCookies();
  }

  // Clicks on email or phone links; the address itself is never sent.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"], a[href^="tel:"]') : null;
    if (a) send('contact_click', {contact_type: a.protocol === 'tel:' ? 'phone' : 'email'});
  }, true);

  window.alphaAnalytics = {
    enable: enable,
    disable: disable,
    // Called only after the form processor accepted a submission. No form
    // content is sent, only which page the enquiry came from.
    lead: function () { send('generate_lead', {form_page: location.pathname}); }
  };
})();
