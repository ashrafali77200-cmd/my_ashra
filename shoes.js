// shoes.js
// تفاعل زر الشراء

document.addEventListener('DOMContentLoaded', function() {
  const buyBtns = document.querySelectorAll('.buy-btn');
  buyBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      alert('تم إضافة الحذاء إلى سلة الشراء!');
    });
  });
});
