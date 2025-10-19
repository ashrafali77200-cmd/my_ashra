// furn.js
// Redirect to login page on buy

document.addEventListener('DOMContentLoaded', function() {
  // زر الشراء
  document.querySelectorAll('.buy-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = 'login.html';
    });
  });
  // معالجة الصور التي لا تظهر
  document.querySelectorAll('.furniture-item img').forEach(function(img) {
    img.onerror = function() {
      this.style.opacity = '0.3';
      this.parentNode.querySelector('h2').textContent = 'Image not found';
      this.parentNode.querySelector('.desc').textContent = 'Sorry, this image is unavailable.';
    };
  });
});
