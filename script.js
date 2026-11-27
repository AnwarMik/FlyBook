
// 1. حركة طيران الأيقونة في الصفحة الرئيسية (index.html)

const planeBtn = document.getElementById('planeBtn');

if (planeBtn) {
    planeBtn.addEventListener('click', function() {
        this.classList.add('fly');
        setTimeout(() => {
            this.classList.remove('fly');
        }, 1200);
    });
}

 
// 2. تفاعل القوائم المنسدلة في صفحة الحجز (book.html)
document.querySelectorAll('.search-field').forEach(field => {
    const input = field.querySelector('input');
    const dropdownItems = field.querySelectorAll('.dropdown-menu li');

    // عند النقر على أي خيار من القائمة
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            // وضع النص الخاص بالخيار داخل حقل الإدخال
            input.value = this.textContent;
        });
    });
});
// book3
document.querySelectorAll('.select-card').forEach(field => {
    const input = field.querySelector('input');
    const dropdownItems = field.querySelectorAll('.dropdown-menu li');

    // عند النقر على أي خيار من القائمة
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            // وضع النص الخاص بالخيار داخل حقل الإدخال
            input.value = this.textContent;
        });
    });
});


// 2. حفظ بيانات المستخدم في صفحة book3.html
const bookSubmitBtn = document.getElementById('bookSubmitBtn');
if (bookSubmitBtn) {
    bookSubmitBtn.addEventListener('click', function() {
        const name = document.getElementById('passengerName').value || "Guest";
        const email = document.getElementById('passengerEmail').value || "Not provided";
        const count = document.getElementById('passengerCount').value || 1;
        const flightClass = document.getElementById('flightClass').value || "Economy";

        // تخزين البيانات في متصفح المستخدم
        localStorage.setItem('booking_name', name);
        localStorage.setItem('booking_email', email);
        localStorage.setItem('booking_count', count);
        localStorage.setItem('booking_class', flightClass);

        // الانتقال لصفحة التلخيص والحساب
        window.location.href = 'book4.html';
    });
}

// 3. قراءة البيانات والحساب التلقائي في صفحة book4.html

document.addEventListener('DOMContentLoaded', () => {
    const summaryName = document.getElementById('summaryName');

    // التأكد أننا في صفحة book4.html
    if (summaryName) {
        // جلب البيانات المخزنة
        const name = localStorage.getItem('booking_name') || "Guest";
        const email = localStorage.getItem('booking_email') || "Not provided";
        const count = parseInt(localStorage.getItem('booking_count')) || 1;
        const flightClass = localStorage.getItem('booking_class') || "Economy";

        // تحديد سعر التذكرة بناءً على الفئة المختارة
        let unitPrice = 500; // سعر Economy الأساسي
        if (flightClass === "Business") {
            unitPrice = 630;
        } else if (flightClass === "First Class") {
            unitPrice = 875;
        }

        // حساب المبلغ الإجمالي
        const total = unitPrice * count;

        // طباعة البيانات الفعلية على الشاشة
        document.getElementById('summaryName').textContent = name;
        document.getElementById('summaryEmail').textContent = email;
        document.getElementById('summaryClass').textContent = flightClass;
        document.getElementById('summaryPassengers').textContent = count;
        document.getElementById('summaryUnitPrice').textContent = `SAR${unitPrice}`;
        document.getElementById('summaryTotal').textContent = `SAR${total}`;
    }
});