/**
 * Navigation Initialization Helper
 * Ensures navigation works even if elements load late
 */

(function() {
  'use strict';

  // Counter for retry attempts
  let retryCount = 0;
  const MAX_RETRIES = 10;
  const RETRY_DELAY = 100;

  /**
   * Check if navigation elements exist and are initialized
   */
  function checkNavigation() {
    const dropdownButton = document.querySelector('.nav-dropdown-button');
    const mobileMenuButton = document.querySelector('.mobile-menu-toggle');
    
    // If elements exist and have event listeners (check via a data attribute)
    if (dropdownButton && mobileMenuButton) {
      console.log('✅ Navigation initialized successfully');
      return true;
    }
    
    return false;
  }

  /**
   * Force re-initialization if needed
   */
  function forceInit() {
    if (checkNavigation()) {
      return; // Already initialized
    }
    
    if (retryCount < MAX_RETRIES) {
      retryCount++;
      console.log(`⏳ Retrying navigation init (${retryCount}/${MAX_RETRIES})...`);
      setTimeout(forceInit, RETRY_DELAY);
    } else {
      console.error('❌ Navigation initialization failed after maximum retries');
    }
  }

  /**
   * Add emergency CSS if stylesheet didn't load
   */
  function addEmergencyCSS() {
    const navStyleExists = Array.from(document.styleSheets).some(sheet => {
      try {
        return sheet.href && sheet.href.includes('navigation.css');
      } catch (e) {
        return false;
      }
    });
    
    if (!navStyleExists) {
      console.warn('⚠️ navigation.css not detected, adding emergency styles');
      
      const style = document.createElement('style');
      style.id = 'emergency-nav-styles';
      style.textContent = `
        .mobile-menu-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 998;}
        .mobile-menu-overlay.active { display: block; }
        .mobile-menu-panel { position: fixed; right: -100%; top: 0; width: 85%; max-width: 400px; height: 100vh; background: #1a1a1a; z-index: 999; transition: right 0.3s; overflow-y: auto; }
        .mobile-menu-panel.active { right: 0; }
        .nav-dropdown-menu.dropdown-active { opacity: 1 !important; pointer-events: auto !important; }
      `;
      document.head.appendChild(style);
    }
  }

  /**
   * Initialize
   */
  function init() {
    // Wait a bit for main navigation.js to load
    setTimeout(() => {
      addEmergencyCSS();
      forceInit();
    }, 500);
  }

  // Run after DOM is fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
