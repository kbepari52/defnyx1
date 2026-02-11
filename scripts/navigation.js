/**
 * Navigation Menu Handler
 * Handles dropdown menus and mobile menu toggle with proper event management
 */

(function() {
  'use strict';

  // State management
  let dropdownOpen = false;
  let mobileMenuOpen = false;
  let dropdownButton = null;
  let dropdownMenu = null;
  let mobileMenuButton = null;
  let mobileMenuOverlay = null;
  let mobileMenuPanel = null;

  // Path helpers
  const isInPagesFolder = window.location.pathname.includes('/pages/');
  const imagesPath = isInPagesFolder ? '../images/' : './images/';
  const pagesPath = isInPagesFolder ? './' : './pages/';
  const homeHref = isInPagesFolder ? '../index.html' : './index.html';

  /**
   * Initialize navigation after DOM is loaded
   */
  function init() {
    normalizeNavbar();

    // Get dropdown elements
    dropdownButton = document.querySelector('.nav-dropdown-button');
    dropdownMenu = document.querySelector('.nav-dropdown-menu');
    
    // Get mobile menu elements
    mobileMenuButton = document.querySelector('.mobile-menu-toggle');
    
    if (dropdownButton && dropdownMenu) {
      setupDropdown();
    }
    
    if (mobileMenuButton) {
      setupMobileMenu();
    }
    
    // Handle clicks outside dropdown
    document.addEventListener('click', handleOutsideClick);

    // Close dropdown on any menu link click (reliable across markup changes)
    document.addEventListener('click', handleDropdownLinkClick, true);
    
    // Handle escape key
    document.addEventListener('keydown', handleEscape);
  }

  /**
   * Normalize navbar markup across pages
   */
  function normalizeNavbar() {
    const header = document.querySelector('header');
    if (!header) return;

    fixHeaderLinks(header);
    fixLogoPath(header);
    ensureDropdownStructure(header);
    ensureMobileToggle(header);
  }

  function fixHeaderLinks(header) {
    const links = header.querySelectorAll('a[href]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) return;

      // Home link
      if (href === '/' || href.endsWith('/index.html') || href === './index.html' || href === '../index.html') {
        link.setAttribute('href', homeHref);
        return;
      }

      // Internal page links
      if (href.includes('/pages/') || href.startsWith('./') || href.startsWith('../')) {
        const fileName = href.split('/').pop();
        if (fileName && fileName.endsWith('.html')) {
          const normalized = isInPagesFolder ? `./${fileName}` : `./pages/${fileName}`;
          link.setAttribute('href', normalized);
        }
      }
    });
  }

  function fixLogoPath(header) {
    const logo = header.querySelector('img[alt="DEFNYX Logo"]');
    if (!logo) return;
    const expected = `${imagesPath}defnyx-new-logo.png`;
    if (logo.getAttribute('src') !== expected) {
      logo.setAttribute('src', expected);
    }
  }

  function ensureDropdownStructure(header) {
    const dropdownButtonCandidate = Array.from(header.querySelectorAll('button')).find(btn =>
      btn.textContent && btn.textContent.toLowerCase().includes('ctf')
    );

    if (!dropdownButtonCandidate) return;

    dropdownButtonCandidate.classList.add('nav-dropdown-button');
    dropdownButtonCandidate.setAttribute('aria-expanded', 'false');
    dropdownButtonCandidate.setAttribute('aria-haspopup', 'true');

    const dropdownWrapper = dropdownButtonCandidate.parentElement;
    if (!dropdownWrapper) return;

    const dropdownMenuCandidate = dropdownWrapper.querySelector('div');
    if (dropdownMenuCandidate) {
      dropdownMenuCandidate.classList.add('nav-dropdown-menu');
      normalizeDropdownContent(dropdownMenuCandidate);
    }
  }

  function normalizeDropdownContent(dropdownMenuElement) {
    const menuContainer = dropdownMenuElement.querySelector('div');
    if (!menuContainer) return;

    const ctfHref = `${pagesPath}ctf.html`;
    const leaderboardHref = `${pagesPath}leaderboard.html`;

    menuContainer.innerHTML = `
      <a href="${ctfHref}" class="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-cyber-cyan hover:bg-muted/50 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar w-5 h-5 text-pink-500">
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
        <span>All Events</span>
      </a>
      <a href="${leaderboardHref}" class="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-cyber-cyan hover:bg-muted/50 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy w-5 h-5 text-pink-500">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
        <span>Leaderboard</span>
      </a>
    `;
  }

  function ensureMobileToggle(header) {
    const toggleButton = header.querySelector('button[aria-label="Toggle menu"]');
    if (!toggleButton) return;
    toggleButton.classList.add('mobile-menu-toggle');
    toggleButton.setAttribute('aria-controls', 'mobile-menu');
  }

  /**
   * Setup dropdown menu interactions
   */
  function setupDropdown() {
    // Prevent hover-only behavior by handling clicks
    dropdownButton.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      toggleDropdown();
    });
    
    // Prevent dropdown from closing when clicking inside it
    dropdownMenu.addEventListener('click', function(e) {
      // Only close if clicking on a link (actual navigation)
      if (e.target.tagName === 'A' || e.target.closest('a')) {
        closeDropdown();
      } else {
        e.stopPropagation();
      }
    });
    
    // For touch devices - prevent default hover behavior
    dropdownButton.addEventListener('touchstart', function(e) {
      e.preventDefault();
      toggleDropdown();
    }, { passive: false });
  }

  /**
   * Setup mobile menu interactions
   */
  function setupMobileMenu() {
    // Create mobile menu overlay if it doesn't exist
    if (!mobileMenuOverlay) {
      mobileMenuOverlay = document.createElement('div');
      mobileMenuOverlay.className = 'mobile-menu-overlay';
      mobileMenuOverlay.style.display = 'none';
      document.body.appendChild(mobileMenuOverlay);
      
      mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Create mobile menu panel if it doesn't exist
    if (!mobileMenuPanel) {
      createMobileMenuPanel();
    }
    
    // Toggle button click
    mobileMenuButton.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  /**
   * Create mobile menu panel
   */
  function createMobileMenuPanel() {
    const homeLink = isInPagesFolder ? '../index.html' : '/';
    
    mobileMenuPanel = document.createElement('div');
    mobileMenuPanel.className = 'mobile-menu-panel';
    mobileMenuPanel.innerHTML = `
      <div class="mobile-menu-header">
        <img src="${imagesPath}defnyx-new-logo.png" alt="DEFNYX Logo" class="h-10 w-auto" style="mix-blend-mode: lighten;">
        <button class="mobile-menu-close" aria-label="Close menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <nav class="mobile-menu-nav">
        <a href="${homeLink}" class="mobile-menu-link">Home</a>
        <a href="${pagesPath}about.html" class="mobile-menu-link">About</a>
        <a href="${pagesPath}services.html" class="mobile-menu-link">Services</a>
        <a href="${pagesPath}methodology.html" class="mobile-menu-link">Methodology</a>
        
        <div class="mobile-menu-dropdown">
          <button class="mobile-menu-dropdown-toggle">
            <span>CTF & Events</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 transition-transform">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div class="mobile-menu-dropdown-content">
            <a href="${pagesPath}ctf.html" class="mobile-menu-sublink">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 2v4"></path>
                <path d="M16 2v4"></path>
                <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                <path d="M3 10h18"></path>
              </svg>
              <span>All Events</span>
            </a>
            <a href="${pagesPath}leaderboard.html" class="mobile-menu-sublink">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                <path d="M4 22h16"></path>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
              </svg>
              <span>Leaderboard</span>
            </a>
          </div>
        </div>
        
        <a href="${pagesPath}blog.html" class="mobile-menu-link">Blog</a>
        <a href="${pagesPath}training.html" class="mobile-menu-link">Training</a>
        <a href="${pagesPath}opportunities.html" class="mobile-menu-link">Careers</a>
        <a href="${pagesPath}contact.html" class="mobile-menu-link">Contact</a>
        
        <a href="${pagesPath}contact.html" class="mobile-menu-cta">Get Assessment</a>
      </nav>
    `;
    
    document.body.appendChild(mobileMenuPanel);
    
    // Close button
    const closeButton = mobileMenuPanel.querySelector('.mobile-menu-close');
    closeButton.addEventListener('click', closeMobileMenu);
    
    // Mobile dropdown toggle
    const mobileDropdownToggle = mobileMenuPanel.querySelector('.mobile-menu-dropdown-toggle');
    const mobileDropdownContent = mobileMenuPanel.querySelector('.mobile-menu-dropdown-content');
    
    if (mobileDropdownToggle) {
      mobileDropdownToggle.addEventListener('click', function(e) {
        e.preventDefault();
        const isOpen = mobileDropdownContent.style.display === 'block';
        mobileDropdownContent.style.display = isOpen ? 'none' : 'block';
        this.querySelector('svg').style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        this.classList.toggle('active');
      });
    }
    
    // Close mobile menu when clicking any link
    const mobileLinks = mobileMenuPanel.querySelectorAll('.mobile-menu-link, .mobile-menu-sublink');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /**
   * Toggle dropdown menu
   */
  function toggleDropdown() {
    if (dropdownOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  }

  /**
   * Open dropdown menu
   */
  function openDropdown() {
    if (!dropdownMenu) return;
    
    dropdownOpen = true;
    dropdownMenu.classList.add('dropdown-active');
    if (dropdownButton) {
      dropdownButton.classList.add('dropdown-open');
    }
    dropdownMenu.style.opacity = '1';
    dropdownMenu.style.pointerEvents = 'auto';
    
    // Update button aria
    if (dropdownButton) {
      dropdownButton.setAttribute('aria-expanded', 'true');
    }
  }

  /**
   * Close dropdown menu
   */
  function closeDropdown() {
    if (!dropdownMenu) return;
    
    dropdownOpen = false;
    dropdownMenu.classList.remove('dropdown-active');
    if (dropdownButton) {
      dropdownButton.classList.remove('dropdown-open');
    }
    dropdownMenu.style.opacity = '0';
    dropdownMenu.style.pointerEvents = 'none';
    
    // Update button aria
    if (dropdownButton) {
      dropdownButton.setAttribute('aria-expanded', 'false');
    }
  }

  /**
   * Close dropdown when a menu link is clicked
   */
  function handleDropdownLinkClick(e) {
    const link = e.target.closest('.nav-dropdown-menu a');
    if (!link) return;

    const label = (link.textContent || '').trim().toLowerCase();
    const targetMap = {
      'all events': `${pagesPath}ctf.html`,
      'leaderboard': `${pagesPath}leaderboard.html`
    };

    if (targetMap[label]) {
      e.preventDefault();
      closeDropdown();
      window.location.href = targetMap[label];
      return;
    }

    closeDropdown();
  }

  /**
   * Toggle mobile menu
   */
  function toggleMobileMenu() {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  /**
   * Open mobile menu
   */
  function openMobileMenu() {
    mobileMenuOpen = true;
    
    if (mobileMenuOverlay) {
      mobileMenuOverlay.style.display = 'block';
      setTimeout(() => {
        mobileMenuOverlay.classList.add('active');
      }, 10);
    }
    
    if (mobileMenuPanel) {
      mobileMenuPanel.classList.add('active');
    }
    
    // Update button aria
    if (mobileMenuButton) {
      mobileMenuButton.setAttribute('aria-expanded', 'true');
    }
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    mobileMenuOpen = false;
    
    if (mobileMenuOverlay) {
      mobileMenuOverlay.classList.remove('active');
      setTimeout(() => {
        mobileMenuOverlay.style.display = 'none';
      }, 300);
    }
    
    if (mobileMenuPanel) {
      mobileMenuPanel.classList.remove('active');
    }
    
    // Update button aria
    if (mobileMenuButton) {
      mobileMenuButton.setAttribute('aria-expanded', 'false');
    }
    
    // Restore body scroll
    document.body.style.overflow = '';
  }

  /**
   * Handle clicks outside dropdown
   */
  function handleOutsideClick(e) {
    // Check if click is outside dropdown
    if (dropdownOpen && dropdownButton && dropdownMenu) {
      if (!dropdownButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
        closeDropdown();
      }
    }
  }

  /**
   * Handle escape key
   */
  function handleEscape(e) {
    if (e.key === 'Escape') {
      if (dropdownOpen) {
        closeDropdown();
      }
      if (mobileMenuOpen) {
        closeMobileMenu();
      }
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
