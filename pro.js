// pro.js
// عند الضغط على صورة في المعرض يتم فتح رابط المتجر المناسب

// النقل إلى صفحات داخلية عند الضغط على الصور
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.img a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if(href && href !== '#') {
        window.location.href = href;
      }
    });
  });
});
