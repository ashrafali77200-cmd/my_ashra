// js.sys
// JavaScript for login.html form validation and feedback

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    // Get values
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const date = document.getElementById('dat').value;
    const num = document.getElementById('num').value.trim();
    const pass = document.getElementById('pass').value;

    // Simple validation
    if (!username || !email || !date || !num || !pass) {
      alert('يرجى تعبئة جميع الحقول.');
      return;
    }
    if (!/^[a-zA-Z0-9_]{3,}$/.test(username)) {
      alert('اسم المستخدم يجب أن يكون 3 أحرف على الأقل ويحتوي على حروف أو أرقام أو _ فقط.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      alert('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    if (!/^\d{10,}$/.test(num)) {
      alert('رقم الهاتف يجب أن يكون 10 أرقام على الأقل.');
      return;
    }
    if (pass.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
      return;
    }
    alert('تم إنشاء الحساب بنجاح!');
    form.reset();
  });
});
