// clothis.js
// Buy button: redirect to login

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.buy-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = 'login.html';
    });
  });
});
