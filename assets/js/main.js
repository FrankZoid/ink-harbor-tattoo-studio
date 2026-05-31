/**
 * Ink Harbor Tattoo Studio - Core JS Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initActiveNavLink();
  initPortfolioFilter();
  initLightbox();
});

/**
 * Mobile Hamburger Menu Toggle
 */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation links on mobile
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}

/**
 * Adds styling class to Header when user scrolls down
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (header) {
    const checkScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check immediately in case of refresh at scroll position
  }
}

/**
 * Automatically sets the active nav link based on current page URL
 */
function initActiveNavLink() {
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Portfolio Filtering System
 */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        // Filter cards
        galleryItems.forEach(item => {
          const itemCategory = item.getAttribute('data-category');
          
          if (filterValue === 'all') {
            item.classList.remove('hidden');
          } else if (itemCategory === filterValue) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }
}

/**
 * Immersive Image Lightbox Viewer
 */
function initLightbox() {
  // Create lightbox markup dynamically if it doesn't exist
  let lightbox = document.getElementById('lightbox');
  
  // Find click triggers (portfolio items and home preview items)
  const triggers = document.querySelectorAll('[data-lightbox-trigger]');
  
  if (triggers.length > 0) {
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'lightbox';
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `
        <div class="lightbox-content-wrap">
          <span class="lightbox-close" id="lightboxClose">&times;</span>
          <img class="lightbox-img" id="lightboxImg" src="" alt="Zoomed tattoo photo">
          <div class="lightbox-caption-wrap">
            <h4 class="lightbox-title" id="lightboxTitle"></h4>
            <div class="lightbox-artist" id="lightboxArtist"></div>
          </div>
        </div>
      `;
      document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxArtist = document.getElementById('lightboxArtist');
    const lightboxClose = document.getElementById('lightboxClose');

    // Attach click events to all image containers
    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        // Find image inside trigger or use target attribute
        const img = trigger.querySelector('img') || trigger;
        const imgSrc = img.getAttribute('src');
        const title = trigger.getAttribute('data-title') || '';
        const artist = trigger.getAttribute('data-artist') || '';

        if (imgSrc) {
          lightboxImg.src = imgSrc;
          lightboxTitle.textContent = title;
          lightboxArtist.textContent = artist;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden'; // Lock page scroll
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Unlock page scroll
      setTimeout(() => {
        lightboxImg.src = '';
      }, 300);
    };

    // Close events
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      // Close only if clicking outside the image container
      if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrap')) {
        closeLightbox();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }
}
