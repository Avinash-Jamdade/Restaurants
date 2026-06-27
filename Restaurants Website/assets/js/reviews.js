/* 
   ==========================================================================
   THE GREEN GAZEBO - REVIEWS MANAGEMENT
   Author: Senior Full-Stack Developer & Brand Designer
   Description: Google reviews widget, dynamic submissions, rating distributions.
   ========================================================================== 
*/

// --- DEFAULT SEED REVIEWS ---
const defaultReviews = [
  {
    id: 'rev1',
    author: 'Garima Sharma',
    avatar: 'G',
    rating: 5,
    date: '2 days ago',
    text: 'Good atmosphere, beautiful arrangements, good staff and service, tasty food 💗'
  },
  {
    id: 'rev2',
    author: 'Ritesh Deshmukh',
    avatar: 'R',
    rating: 5,
    date: '1 week ago',
    text: 'Great place to hangout, peppy music, fast service, amazing vibe!'
  },
  {
    id: 'rev3',
    author: 'Sneha Patil',
    avatar: 'S',
    rating: 5,
    date: '2 weeks ago',
    text: 'Excellent selection of chicken raan and murg mussalam. The private dining room was perfect for our team corporate dinner. Highly recommended for couples too!'
  },
  {
    id: 'rev4',
    author: 'Vikram Malhotra',
    avatar: 'V',
    rating: 4,
    date: '3 weeks ago',
    text: 'Nice gazebo vibe, food was extremely tasty and pocket-friendly. Service was slightly slow on a busy Saturday night, but the polite staff made up for it.'
  },
  {
    id: 'rev5',
    author: 'Ananya Joshi',
    avatar: 'A',
    rating: 5,
    date: '1 month ago',
    text: 'Loved the Happy Hour deals! Sitting inside the neon-lit garden arches with friends felt like a premium resort. Will visit again.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const reviewsContainer = document.getElementById('reviews-list');
  const reviewForm = document.getElementById('add-review-form');
  const testimonialSlider = document.querySelector('.testimonial-slider-wrapper');

  // Load reviews from LocalStorage or seed default
  let reviews = JSON.parse(localStorage.getItem('gz_reviews'));
  if (!reviews) {
    reviews = [...defaultReviews];
    localStorage.setItem('gz_reviews', JSON.stringify(reviews));
  }

  // --- 1. RENDER REVIEW PAGE LIST & STATISTICS ---
  if (reviewsContainer) {
    renderReviewsDashboard();
    renderReviewsList();
  }

  function renderReviewsDashboard() {
    const totalReviews = 1169 + (reviews.length - defaultReviews.length);
    // Let's compute weighted average
    const localSum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    const defaultSum = 4.2 * 1169;
    const computedAvg = ((defaultSum + (localSum - defaultReviews.reduce((a,c) => a + c.rating, 0))) / totalReviews).toFixed(1);

    // Update numbers
    const avgNumEl = document.querySelector('.rating-avg-num');
    const totalCountEls = document.querySelectorAll('.reviews-total-count');
    
    if (avgNumEl) avgNumEl.textContent = computedAvg;
    totalCountEls.forEach(el => {
      el.textContent = `${totalReviews.toLocaleString()} Google Reviews`;
    });

    // Histogram calculations
    const counts = {5: 910, 4: 180, 3: 50, 2: 12, 1: 17}; // Seed distributions
    // Add local additions
    reviews.forEach(r => {
      if (counts[r.rating] !== undefined) {
        counts[r.rating]++;
      }
    });

    const sumCounts = Object.values(counts).reduce((a,b) => a+b, 0);

    for (let stars = 1; stars <= 5; stars++) {
      const fillEl = document.getElementById(`bar-fill-${stars}`);
      const countEl = document.getElementById(`count-val-${stars}`);
      if (fillEl && countEl) {
        const percent = ((counts[stars] / sumCounts) * 100).toFixed(1);
        fillEl.style.width = `${percent}%`;
        countEl.textContent = counts[stars];
      }
    }
  }

  function renderReviewsList() {
    reviewsContainer.innerHTML = '';
    
    reviews.forEach(review => {
      const card = document.createElement('div');
      card.className = 'review-item-card reveal active';
      
      // Star HTML
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        starsHtml += i <= review.rating 
          ? '★' 
          : '☆';
      }

      card.innerHTML = `
        <div class="review-card-header">
          <div class="reviewer-profile">
            <div class="reviewer-avatar">${review.avatar}</div>
            <div class="reviewer-info">
              <h4>${review.author}</h4>
              <span>Verified Customer • ${review.date}</span>
            </div>
          </div>
          <div class="review-card-stars">${starsHtml}</div>
        </div>
        <p class="review-body-text">"${review.text}"</p>
      `;
      reviewsContainer.appendChild(card);
    });
  }

  // --- 2. REVIEW FORM HANDLER ---
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const authorInput = document.getElementById('review-author');
      const ratingInput = document.getElementById('review-rating');
      const textInput = document.getElementById('review-text');

      if (!authorInput.value.trim() || !textInput.value.trim()) {
        showToast('Submission Error', 'Please fill in all fields before submitting.', 'error');
        return;
      }

      const newReview = {
        id: 'rev_' + Date.now(),
        author: authorInput.value.trim(),
        avatar: authorInput.value.trim().charAt(0).toUpperCase(),
        rating: parseInt(ratingInput.value, 10),
        date: 'Just now',
        text: textInput.value.trim()
      };

      reviews.unshift(newReview); // Add to beginning
      localStorage.setItem('gz_reviews', JSON.stringify(reviews));

      showToast('Review Submitted', 'Thank you for your valuable feedback!', 'success');

      // Reset
      reviewForm.reset();
      
      // Re-render
      renderReviewsDashboard();
      renderReviewsList();
    });
  }

  // --- 3. AUTO-SLIDING TESTIMONIALS (HOME) ---
  if (testimonialSlider) {
    initTestimonialSlider(testimonialSlider);
  }

  function initTestimonialSlider(sliderWrapper) {
    const slidesContainer = sliderWrapper.querySelector('.testimonial-slides');
    if (!slidesContainer) return;

    // Render slides from data
    slidesContainer.innerHTML = '';
    reviews.slice(0, 3).forEach((review, index) => {
      const slide = document.createElement('div');
      slide.className = `testimonial-slide ${index === 0 ? 'active' : ''}`;
      
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        starsHtml += i <= review.rating ? '★' : '☆';
      }

      slide.innerHTML = `
        <div class="stars-row">${starsHtml}</div>
        <blockquote class="testimonial-quote">"${review.text}"</blockquote>
        <div class="testimonial-author">
          <cite class="author-name">${review.author}</cite>
          <span class="author-title">Google Reviewer</span>
        </div>
      `;
      slidesContainer.appendChild(slide);
    });

    let currentSlide = 0;
    const slides = slidesContainer.querySelectorAll('.testimonial-slide');
    if (slides.length <= 1) return;

    // Auto rotate every 5 seconds
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000);
  }
});
