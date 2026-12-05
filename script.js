const contactBtn = document.getElementById("contactBtn");
const contactInfo = document.getElementById("contactInfo");

const clickBtn = document.getElementById("clickBtn");
const statusMessage = document.getElementById("statusMessage");

let clicks = 0;

contactBtn.addEventListener("click", function () {
    if (contactInfo.textContent === "") {
        contactInfo.textContent = "تواصل مع إياد على GitHub أو LinkedIn!";
    } else {
        contactInfo.textContent = "";
    }
});

clickBtn.addEventListener("click", function () {
    clicks++;
    statusMessage.textContent = "تم الضغط على الزر " + clicks + " مرة!";
});
const resetBtn = document.getElementById("resetBtn");
const themeBtn = document.getElementById("themeBtn");

resetBtn.addEventListener("click", function () {
    clicks = 0;
    statusMessage.textContent = "تم تصفير العداد!";
});

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
});
const tipBtn = document.getElementById("tipBtn");
const tipDisplay = document.getElementById("tipDisplay");

const codingTips = [
    "اكتب كود نظيف وواضح، لأنك هترجع تقرأه بعد شهور.",
    "قسّم المشكلة الكبيرة لخطوات صغيرة، وحل كل خطوة لوحدها.",
    "الـ Console في المتصفح (F12) هو أفضل صديق ليك لاكتشاف الأخطاء.",
    "الممارسة اليومية 30 دقيقة أفضل بكتير من 5 ساعات مرة واحدة في الأسبوع.",
    "لا تخاف من رسائل الخطأ؛ اقرأها بهدوء لأنها بتقول لك المشكلة فين بالظبط."
];

tipBtn.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * codingTips.length);
    tipDisplay.textContent = codingTips[randomIndex];
});
contactBtn.addEventListener("click", function () {
    if (contactInfo.innerHTML === "") {
        // استبدل 201064335342 برقمك مع كود الدولة بدون أصفار في البداية أو علامة + (مثال لمصر: 201064335342)
        // واستبدل pov_eyad_1باسم حسابك على إنستجرام
        const whatsappUrl = "https://wa.me/201XXXXXXXXX?text=" + encodeURIComponent("أهلاً إياد، شفت صفحتك وحابب أستفسر عن خدمة بناء صفحة أو أداة ويب.");
        const instagramUrl = "https://www.instagram.com/your_instagram/";

        contactInfo.innerHTML =
            'تواصل معي مباشرة عبر: ' +
            '<a href="' + whatsappUrl + '" target="_blank">واتساب</a> | ' +
            '<a href="' + instagramUrl + '" target="_blank">إنستجرام</a>';
    } else {
        contactInfo.innerHTML = "";
    }
});