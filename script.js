document.addEventListener("DOMContentLoaded", () => {
  // 1. العداد التفاعلي
  let count = 0;
  const clickBtn = document.getElementById("clickBtn");
  const resetBtn = document.getElementById("resetBtn");
  const statusMessage = document.getElementById("statusMessage");

  function updateCounterText() {
    if (!statusMessage) return;
    statusMessage.textContent = `عدد الضغطات الحالي: ${count}`;
  }

  if (clickBtn) {
    clickBtn.addEventListener("click", () => {
      count += 1;
      updateCounterText();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      count = 0;
      updateCounterText();
    });
  }

  updateCounterText();

  // 2. تبديل الوضع (فاتح / داكن) مع حفظ الاختيار
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("portfolioTheme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");
    });
  }

  // 3. نصيحة برمجية عشوائية (بدون تكرار متتالي)
  const tips = [
    "قسّم الصفحة الكبيرة لأقسام واضحة واختبرها دايماً على شاشة الموبايل قبل النشر.",
    "الأسماء الواضحة للمتغيرات والكلاسات بتوفر عليك وقت كبير لما ترجع تعدّل الكود بعد أسبوع.",
    "راجع الكود خطوة بخطوة وافهم دور كل سطر بدل ما تنسخه وتلصقه وخلاص.",
    "استخدم Console في المتصفح (F12) أول ما تلاحظ زر أو تفاعل مش شغال زي المتوقع.",
    "احتفظ بنسخة نظيفة ومنظمة من ملفاتك وارفَع التعديلات على GitHub أول بأول."
  ];

  let lastTipIndex = -1;
  const tipBtn = document.getElementById("tipBtn");
  const tipMessage = document.getElementById("tipMessage");

  if (tipBtn && tipMessage) {
    tipBtn.addEventListener("click", () => {
      let randomIndex = Math.floor(Math.random() * tips.length);
      if (tips.length > 1 && randomIndex === lastTipIndex) {
        randomIndex = (randomIndex + 1) % tips.length;
      }
      lastTipIndex = randomIndex;
      tipMessage.textContent = tips[randomIndex];
    });
  }

// 4. معلومة تواصل سريعة أسفل زر الواتساب
  const contactInfo = document.getElementById("contactInfo");
  if (contactInfo) {
    contactInfo.textContent = "التواصل المباشر عبر واتساب: 201064335342";
  }

  // 5. زر العودة للأعلى
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
  }
});