/* js/main.js - Shared JavaScript */
// Mobile menu toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === "#" || href === "") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      if (navLinks && navLinks.classList.contains('active')) navLinks.classList.remove('active');
    }
  });
});

// Set active navigation link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Search functionality demo
const searchBtn = document.querySelector('.search-bar button');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    alert('🔍 Search functionality coming soon. Contact our agents for personalized property recommendations!');
  });
}