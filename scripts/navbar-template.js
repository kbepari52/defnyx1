/**
 * Shared Navbar Template
 * This file provides a consistent navbar across all pages
 */

(function() {
  'use strict';

  const navbarHTML = `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-lg shadow-lg border-b border-border/50">
      <nav class="container mx-auto px-3 sm:px-4 lg:px-6 h-16 sm:h-18 lg:h-20 flex items-center justify-between">
        <!-- Logo -->
        <a class="flex items-center gap-2 sm:gap-3 group flex-shrink-0" href="/">
          <div class="relative">
            <img src="./images/defnyx-new-logo.png" alt="DEFNYX Logo" class="h-10 sm:h-12 lg:h-14 w-auto transition-all duration-300 group-hover:scale-105" style="mix-blend-mode: lighten;">
            <div class="absolute inset-0 blur-lg bg-gradient-to-r from-cyan-400/20 via-pink-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <ul class="hidden xl:flex items-center gap-4 2xl:gap-6">
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="/" data-page="home">
              Home
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/about.html" data-page="about">
              About
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/services.html" data-page="services">
              Services
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/methodology.html" data-page="methodology">
              Methodology
            </a>
          </li>
          
          <!-- CTF & Events Dropdown -->
          <li class="relative group">
            <div class="relative">
              <button class="nav-dropdown-button flex items-center gap-1 relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" aria-expanded="false" aria-haspopup="true">
                CTF &amp; Events
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down w-3 h-3 2xl:w-4 2xl:h-4 transition-transform group-hover:rotate-180">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div class="nav-dropdown-menu absolute left-0 top-full pt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                <div class="bg-card/95 backdrop-blur-lg border border-border/50 rounded-lg shadow-xl min-w-[200px] py-2">
                  <a href="./pages/ctf.html" class="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-cyber-cyan hover:bg-muted/50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar w-5 h-5 text-pink-500">
                      <path d="M8 2v4" />
                      <path d="M16 2v4" />
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <path d="M3 10h18" />
                    </svg>
                    <span>All Events</span>
                  </a>
                  <a href="./pages/leaderboard.html" class="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-cyber-cyan hover:bg-muted/50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy w-5 h-5 text-pink-500">
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24  7 22" />
                      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                    <span>Leaderboard</span>
                  </a>
                </div>
              </div>
            </div>
          </li>

          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/blog.html" data-page="blog">
              Blog
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/training.html" data-page="training">
              Training
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/opportunities.html" data-page="opportunities">
              Careers
            </a>
          </li>
          <li class="relative">
            <a class="nav-link relative font-medium text-xs 2xl:text-sm uppercase tracking-wider transition-colors duration-300 whitespace-nowrap text-muted-foreground hover:text-foreground" href="./pages/contact.html" data-page="contact">
              Contact
            </a>
          </li>
        </ul>

        <!-- CTA Button -->
        <a class="hidden xl:flex items-center justify-center btn-cyber-primary text-xs 2xl:text-sm px-4 py-2 2xl:px-6 2xl:py-3 whitespace-nowrap flex-shrink-0" href="./pages/contact.html">
          <span class="hidden 2xl:inline">Get Assessment</span>
          <span class="inline 2xl:hidden">Get Assessed</span>
        </a>

        <!-- Mobile Menu Toggle -->
        <button type="button" class="mobile-menu-toggle xl:hidden p-2 text-foreground hover:text-cyber-cyan transition-colors rounded-lg hover:bg-muted/50 flex-shrink-0 relative z-50 border border-gray-700" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu w-6 h-6">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </nav>
    </header>
  `;

  /**
   * Inject navbar into page
   */
  function injectNavbar() {
    // Find the body element or a placeholder
    const body = document.body;
    if (!body) return;

    // Find if there's already a header
    const existingHeader = document.querySelector('header.fixed.top-0');
    if (existingHeader) {
      // Replace existing header
      existingHeader.outerHTML = navbarHTML;
    } else {
      // Insert at the beginning of body
      body.insertAdjacentHTML('afterbegin', navbarHTML);
    }

    // Set active page
    setActivePage();
  }

  /**
   * Set active page indicator
   */
  function setActivePage() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = 
        (currentPath === '/' && href === '/') ||
        (currentPath !== '/' && href !== '/' && currentPath.includes(href.replace('./', '')));
      
      if (isActive) {
        link.classList.remove('text-muted-foreground');
        link.classList.add('text-cyber-cyan');
        
        // Add active underline
        const underline = document.createElement('div');
        underline.className = 'absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary';
        underline.style.transform = 'none';
        underline.style.transformOrigin = '50% 50% 0px';
        underline.style.opacity = '1';
        
        // Check if doesn't already have underline
        if (!link.querySelector('div')) {
          link.appendChild(underline);
        }
      }
    });
  }

  /**
   * Fix logo path for pages in subdirectories
   */
  function fixLogoPath() {
    const logo = document.querySelector('header img[alt="DEFNYX Logo"]');
    if (logo && window.location.pathname.includes('/pages/')) {
      logo.src = logo.src.replace('./images/', '../images/');
      
      // Fix all navigation links
      const links = document.querySelectorAll('header a');
      links.forEach(link => {
        let href = link.getAttribute('href');
        if (href && href.startsWith('./pages/')) {
          // We're in a subpage, so links to other pages should stay as is
          // But the home link needs to be fixed
        } else if (href === '/') {
          link.setAttribute('href', '../index.html');
        }
      });
    }
  }

  /**
   * Initialize
   */
  function init() {
    // Only inject if not in a React/Vue app context
    const root = document.getElementById('root');
    if (!root || root.children.length === 0) {
      injectNavbar();
      fixLogoPath();
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
