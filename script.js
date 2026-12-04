// 1. زر رسالة الترحيب التفاعلية
const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');

welcomeBtn.addEventListener('click', function() {
    welcomeMessage.textContent = "أهلاً بك يا دكتور/زائرنا العزيز في صفحتي البحثية! نتمنى لك قراءة ممتعة ومفيدة 🌟";
    alert("مرحباً بك في الصفحة البحثية الخاصة بالتكليف النهائي!");
});

// 2. زر إضافي: تبديل الوضع الليلي / النهاري (تغيير لون الخلفية)
const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = "تبديل الوضع النهاري ☀️";
    } else {
        themeBtn.textContent = "تبديل الوضع الليلي 🌙";
    }
});

// 3. زر إضافي: إخفاء أو إظهار قسم المراجع
const toggleInfoBtn = document.getElementById('toggleInfoBtn');
const referencesSection = document.getElementById('referencesSection');

toggleInfoBtn.addEventListener('click', function() {
    if (referencesSection.style.display === "none") {
        referencesSection.style.display = "block";
    } else {
        referencesSection.style.display = "none";
    }
});