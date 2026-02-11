/**
 * CDN Library Injector
 * Dynamically injects CDN libraries based on backend configuration
 * This file is loaded by the frontend to fetch and inject enabled libraries
 */

(function() {
  'use strict';

  const CDN_LIBRARY_ENDPOINT = '/api/cdn-libraries/active';
  const MAX_RETRY_ATTEMPTS = 3;
  const RETRY_DELAY = 1000;

  /**
   * Fetch active CDN libraries from backend
   */
  async function fetchActiveLibraries(attempt = 1) {
    try {
      const response = await fetch(CDN_LIBRARY_ENDPOINT);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(`CDN library fetch attempt ${attempt} failed:`, error.message);
      if (attempt < MAX_RETRY_ATTEMPTS) {
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * attempt));
        return fetchActiveLibraries(attempt + 1);
      }
      console.error('Failed to fetch CDN libraries after max retries');
      return { grouped: { css: { head: [] }, js: { head: [], 'body-start': [], 'body-end': [] } } };
    }
  }

  /**
   * Inject CSS library
   */
  function injectCSSLibrary(lib) {
    if (document.querySelector(`link[data-cdn-id="${lib.id}"]`)) {
      return; // Already injected
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = lib.jsdelivr_url;
    link.setAttribute('data-cdn-id', lib.id);
    link.setAttribute('data-cdn-name', lib.name);
    link.setAttribute('data-cdn-version', lib.version);
    
    if (lib.integrity_hash) {
      link.integrity = lib.integrity_hash;
    }
    
    if (lib.crossorigin) {
      link.crossOrigin = lib.crossorigin;
    }

    link.onerror = function() {
      console.error(`Failed to load CDN library: ${lib.name} (${lib.version})`);
    };

    document.head.appendChild(link);
  }

  /**
   * Inject JS library
   */
  function injectJSLibrary(lib, position) {
    if (document.querySelector(`script[data-cdn-id="${lib.id}"]`)) {
      return; // Already injected
    }

    const script = document.createElement('script');
    script.src = lib.jsdelivr_url;
    script.setAttribute('data-cdn-id', lib.id);
    script.setAttribute('data-cdn-name', lib.name);
    script.setAttribute('data-cdn-version', lib.version);
    
    if (lib.integrity_hash) {
      script.integrity = lib.integrity_hash;
    }
    
    if (lib.crossorigin) {
      script.crossOrigin = lib.crossorigin;
    }

    script.onerror = function() {
      console.error(`Failed to load CDN library: ${lib.name} (${lib.version})`);
    };

    // Inject based on position
    if (position === 'head') {
      document.head.appendChild(script);
    } else if (position === 'body-start') {
      document.body.insertBefore(script, document.body.firstChild);
    } else {
      document.body.appendChild(script);
    }
  }

  /**
   * Main injection function
   */
  async function injectCDNLibraries() {
    try {
      const data = await fetchActiveLibraries();
      const { grouped } = data;

      // Inject CSS libraries in head
      if (grouped.css && grouped.css.head) {
        grouped.css.head.forEach(lib => injectCSSLibrary(lib));
      }

      // Inject JS libraries in head (synchronous loading order)
      if (grouped.js && grouped.js.head) {
        for (const lib of grouped.js.head) {
          injectJSLibrary(lib, 'head');
        }
      }

      // Inject body-start JS libraries
      if (grouped.js && grouped.js['body-start']) {
        grouped.js['body-start'].forEach(lib => injectJSLibrary(lib, 'body-start'));
      }

      // Inject body-end JS libraries (after DOM ready)
      if (grouped.js && grouped.js['body-end']) {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', () => {
            grouped.js['body-end'].forEach(lib => injectJSLibrary(lib, 'body-end'));
          });
        } else {
          grouped.js['body-end'].forEach(lib => injectJSLibrary(lib, 'body-end'));
        }
      }

      console.log(`✅ CDN Library Injector: Loaded ${data.count || 0} libraries`);
    } catch (error) {
      console.error('CDN Library Injector error:', error);
    }
  }

  // Auto-inject on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCDNLibraries);
  } else {
    injectCDNLibraries();
  }

  // Expose reload function for admin panel
  window.reloadCDNLibraries = injectCDNLibraries;

})();
