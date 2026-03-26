const stars = document.querySelectorAll('.stars span');
const btn = document.getElementById('submit-btn');

let selectedRating = 0;

// تشغيل النجوم باللمس والضغط
stars.forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = star.getAttribute('data-value');
        
        // مسح الألوان القديمة
        stars.forEach(s => s.classList.remove('active'));
        
        // تنوير النجمة المختارة والسابقة
        star.classList.add('active');
        let next = star.nextElementSibling;
        while(next) {
            next.classList.add('active');
            next = next.nextElementSibling;
        }
    });
});

// رسالة النجاح الشيك
btn.addEventListener('click', () => {
    if(selectedRating === 0) {
        alert("من فضلك اختر التقييم بالنجوم أولاً 😊");
        return;
    }
    
    const card = document.getElementById('card-content');
    card.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <div class="check-icon">✔</div>
            <h2 style="margin-bottom: 10px;">تم الإرسال بنجاح!</h2>
            <p style="opacity: 0.9;">Opt. Diaa Mohamed يتمنى لك دوام الصحة والعافية.</p>
        </div>
    `;
});