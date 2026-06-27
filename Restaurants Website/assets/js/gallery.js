/* 
   ==========================================================================
   THE GREEN GAZEBO - GALLERY COMPONENT
   Author: Senior Full-Stack Developer & Brand Designer
   Description: Masonry column sorting, custom Lightbox slider & events.
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const lightboxPrev = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
  const lightboxNext = lightbox ? lightbox.querySelector('.lightbox-next') : null;

  if (galleryItems.length === 0) return;

  let visibleImages = [...galleryItems];
  let currentIndex = 0;

  // --- 1. FILTERING ---
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle button class
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });

      // Recalculate visible images for Lightbox index tracking
      visibleImages = [...galleryItems].filter(item => !item.classList.contains('hidden'));
    });
  });

  // --- 2. LIGHTBOX INTERACTION ---
  galleryItems.forEach(item => {
    const overlay = item.querySelector('.gallery-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        openLightbox(item);
      });
    }
  });

  function openLightbox(item) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    // Find index in current visible subset
    currentIndex = visibleImages.indexOf(item);

    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock page scroll
  }

  function updateLightboxContent() {
    if (currentIndex < 0 || currentIndex >= visibleImages.length) return;
    
    const activeItem = visibleImages[currentIndex];
    const imgElement = activeItem.querySelector('img');
    const titleElement = activeItem.querySelector('.gallery-overlay-title');

    if (imgElement && lightboxImg && lightboxCaption) {
      lightboxImg.src = imgElement.src;
      lightboxImg.alt = imgElement.alt || 'The Green Gazebo';
      lightboxCaption.textContent = titleElement ? titleElement.textContent : '';
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Release scroll
    }
  }

  function navigateLightbox(direction) {
    if (visibleImages.length <= 1) return;

    if (direction === 'next') {
      currentIndex = (currentIndex + 1) % visibleImages.length;
    } else {
      currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    }
    
    updateLightboxContent();
  }

  // Event bindings
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
  }

  // Click outside to close
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox('next');
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox('prev');
      }
    }
  });
});
