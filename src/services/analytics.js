/**
 * Umami Analytics Service (Self-Hosted)
 * Inyecta el tracker de forma segura usando el proxy local /stats/*
 * para no exponer el panel admin de Umami a Internet.
 */

export function initAnalytics() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
  const scriptUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL || '/stats/script.js';
  const hostUrl = import.meta.env.VITE_UMAMI_HOST_URL || '/stats';
  const domains = import.meta.env.VITE_UMAMI_DOMAINS || '';

  if (!websiteId) {
    return;
  }

  if (document.getElementById('umami-script')) {
    return;
  }

  const script = document.createElement('script');
  script.id = 'umami-script';
  script.defer = true;
  script.src = scriptUrl;
  script.setAttribute('data-website-id', websiteId);
  script.setAttribute('data-host-url', hostUrl);
  script.setAttribute('data-auto-track', 'true');

  if (domains) {
    script.setAttribute('data-domains', domains);
  }

  document.head.appendChild(script);
}

export function trackEvent(eventName, eventData = {}) {
  if (
    typeof window !== 'undefined' &&
    window.umami &&
    typeof window.umami.track === 'function'
  ) {
    window.umami.track(eventName, eventData);
  }
}
