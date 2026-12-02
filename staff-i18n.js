(function () {
  "use strict";
  if (window.__POINTS_STAFF_I18N__) return;
  window.__POINTS_STAFF_I18N__ = true;

  const translations = {
    "نظام النقاط والتحفيز المدرسي":"School Points & Motivation System",
    "لوحة تحفيزية لرفع مستوى السلوك والتفاعل بين الطلاب":"A motivation dashboard to improve student behavior and engagement",
    "الصف الحالي:":"Current class:",
    "تسجيل الخروج":"Log out",
    "إعادة التحقق":"Recheck",
    "اسم المدرسة":"School name",
    "اسم المعلم":"Teacher name",
    "انتهاء الترخيص":"License expiry",
    "رقم الترخيص":"License number",
    "رقم الإصدار":"Version",
    "إجمالي الطلاب":"Total students",
    "إجمالي النقاط":"Total points",
    "الطلاب المتميزون":"Top-performing students",
    "طلاب نقاطهم بالسالب":"Students with negative points",
    "لوحة الشرف":"Honor Board",
    "ترتيب الطلاب":"Student ranking",
    "الترتيب":"Rank",
    "اسم الطالب":"Student name",
    "المستوى":"Level",
    "النقاط":"Points",
    "📋 إدارة الصفوف":"📋 Class Management",
    "📖 اختيار الصف":"📖 Select Class",
    "📋 إضافة صف":"📋 Add Class",
    "👨‍🎓 تسجيل الطلاب":"👨‍🎓 Student Registration",
    "➕ إضافة طالب":"➕ Add Student",
    "🗑️ حذف طالب":"🗑️ Delete Student",
    "🎲 اختيار طالب عشوائي":"🎲 Pick a Random Student",
    "📊 تصنيف الطلاب":"📊 Student Classification",
    "📊 مستويات الطلاب":"📊 Student Levels",
    "📝 الاختبار التشخيصي":"📝 Diagnostic Test",
    "📝 تصنيف حسب الامتحانات":"📝 Classify by Exams",
    "🔀 تقسيم الطلاب":"🔀 Divide Students",
    "🏆 درجات المجموعات":"🏆 Group Scores",
    "🏥 الحالات المرضية":"🏥 Medical Cases",
    "⭐ النقاط":"⭐ Points",
    "➕ إضافة نقاط":"➕ Add Points",
    "🔻 خصم نقاط":"🔻 Deduct Points",
    "⚠️ إعطاء إنذار":"⚠️ Issue Warning",
    "🎯 نقاط المجموعات":"🎯 Group Points",
    "📊 نقاط الطلاب":"📊 Student Points",
    "📢 نتائج الواجبات المنزلية":"📢 Homework Results",
    "🏆 لوحة الشرف في واجبات النقاط المنزلية":"🏆 Homework Points Honor Board",
    "🏆 تحفيز الطلاب":"🏆 Student Motivation",
    "🏅 مكتبة الجوائز":"🏅 Rewards Library",
    "🎁 صندوق المفاجآت":"🎁 Surprise Box",
    "🏆 تغيير الجوائز":"🏆 Change Rewards",
    "📸 صور الفائقين":"📸 Top Students Photos",
    "🏆 شهادات التقدير":"🏆 Certificates of Appreciation",
    "🌟 شهادات الطالب الأسطوري":"🌟 Legendary Student Certificates",
    "🎉 الاحتفال بالطالب المثالي":"🎉 Celebrate the Ideal Student",
    "📋 المتابعة":"📋 Follow-up",
    "📋 المتابعة اليومية":"📋 Daily Follow-up",
    "📝 المتابعة الأكاديمية (الدرجات)":"📝 Academic Follow-up (Grades)",
    "📋 التقييمات (الفصل الأول والثاني)":"📋 Assessments (Terms 1 & 2)",
    "📊 تقرير شامل عن الطالب":"📊 Comprehensive Student Report",
    "📚 إصدار جميع التقارير":"📚 Generate All Reports",
    "⚠️ المخالفات":"⚠️ Violations",
    "📞 التواصل مع ولي الأمر":"📞 Parent Communication",
    "📨 سجل مراسلات أولياء الأمور":"📨 Parent Communication Log",
    "⚙️ عن البرنامج":"⚙️ About the Program",
    "💾 نسخ احتياطي":"💾 Backup",
    "📂 استعادة نسخة":"📂 Restore Backup",
    "🔄 تحديث":"🔄 Refresh",
    "⚠️ إعادة ضبط":"⚠️ Reset",
    "🔄 تصفير النقاط":"🔄 Reset Points",
    "🌐 رابط التضمين":"🌐 Embed Link",
    "🔥 تحدي اليوم":"🔥 Daily Challenge",
    "👨‍💻 عن المطور":"👨‍💻 About the Developer",
    "الترتيب:":"Rank:",
    "إغلاق":"Close",
    "إلغاء":"Cancel",
    "حفظ":"Save",
    "💾 حفظ":"💾 Save",
    "💾 حفظ البيانات":"💾 Save Data",
    "حفظ البيانات":"Save Data",
    "تأكيد":"Confirm",
    "بحث":"Search",
    "اسم الطالب:":"Student name:",
    "اختر الطالب:":"Select student:",
    "اختر الصف:":"Select class:",
    "الحالة":"Status",
    "التاريخ":"Date",
    "الوقت":"Time",
    "المجموع":"Total",
    "النسبة":"Percentage",
    "الدرجة":"Score",
    "الطالب":"Student",
    "المستوى الحالي":"Current level",
    "ممتاز":"Excellent",
    "جيد جداً":"Very Good",
    "جيد":"Good",
    "مقبول":"Acceptable",
    "ضعيف":"Weak",
    "تم إيقاف الوصول مؤقتًا":"Access has been temporarily suspended",
    "تعذر التحقق من الترخيص أو الباقة.":"Unable to verify the license or subscription.",
    "☁️ تسجيل الدخول مطلوب للمزامنة":"☁️ Sign in is required to sync",
    "📅 جاري التحميل...":"📅 Loading...",
    "📋 الكل":"📋 All",
    "😊 إيجابية":"😊 Positive",
    "😠 سلبية":"😠 Negative",
    "💬 واتساب":"💬 WhatsApp",
    "📧 بريد":"📧 Email",
    "🎓 تعليم قطر":"🎓 Qatar Education",
    "🖨️ طباعة":"🖨️ Print",
    "📊 تصدير Excel":"📊 Export to Excel",
    "📊 تحميل Excel":"📊 Download Excel",
    "👁️ معاينة":"👁️ Preview",
    "📋 تطبيق":"📋 Apply",
    "🗑️ مسح":"🗑️ Clear",
    "⬅️ العودة":"⬅️ Back",
    "التالي":"Next",
    "السابق":"Previous"
  };

  const reverse = Object.fromEntries(Object.entries(translations).map(([ar,en]) => [en,ar]));
  let language = localStorage.getItem("pointsStaffLanguage") === "en" ? "en" : "ar";
  const originalText = new WeakMap();
  const lastWritten = new WeakMap();

  function clean(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function translateTextNode(node, force) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const raw = node.nodeValue;
    if (!force && lastWritten.get(node) === raw) return;
    const key = clean(raw);
    if (!key) return;
    const map = language === "en" ? translations : reverse;
    const translated = map[key];
    if (translated) {
      if (!originalText.has(node)) originalText.set(node, raw);
      const leading = raw.match(/^\s*/)?.[0] || "";
      const trailing = raw.match(/\s*$/)?.[0] || "";
      node.nodeValue = leading + translated + trailing;
      lastWritten.set(node, node.nodeValue);
    }
  }
  function translateElement(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.matches("script,style,textarea,input,option[data-keep-original]")) return;
    if (el.hasAttribute("data-i18n-original")) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => translateTextNode(node, true));
    ["placeholder","title","aria-label"].forEach(attr => {
      const v = el.getAttribute(attr);
      if (!v) return;
      const map = language === "en" ? translations : reverse;
      if (map[clean(v)]) el.setAttribute(attr, map[clean(v)]);
    });
  }
  function translateAll(root) {
    translateElement(root || document.body);
  }
  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  const nativePrompt = window.prompt.bind(window);
  function mapDialog(s) {
    const map = language === "en" ? translations : reverse;
    return map[clean(s)] || s;
  }
  window.alert = message => nativeAlert(mapDialog(message));
  window.confirm = message => nativeConfirm(mapDialog(message));
  window.prompt = (message, value) => nativePrompt(mapDialog(message), value);

  function applyDirection() {
    document.documentElement.lang = language === "en" ? "en" : "ar";
    document.documentElement.dir = language === "en" ? "ltr" : "rtl";
    document.body.classList.toggle("points-language-en", language === "en");
    if (!document.getElementById("points-language-style")) {
      const style = document.createElement("style"); style.id = "points-language-style";
      style.textContent = "body.points-language-en .modal-content{direction:ltr!important;text-align:left}body.points-language-en .search-box input,body.points-language-en .message-textarea{direction:ltr;text-align:left}body.points-language-en .dropdown-content{right:auto;left:0}body.points-language-en .table th:nth-child(2),body.points-language-en .table td:nth-child(2){text-align:left;padding-left:30px;padding-right:12px}";
      document.head.appendChild(style);
    }
    translateAll(document.body);
    const btn = document.getElementById("points-language-switch");
    if (btn) btn.textContent = language === "en" ? "العربية" : "English";
  }
  function buildSwitch() {
    if (!document.body || document.getElementById("points-language-switch")) return;
    const btn = document.createElement("button");
    btn.id = "points-language-switch";
    btn.type = "button";
    btn.textContent = language === "en" ? "العربية" : "English";
    btn.setAttribute("aria-label", "Switch interface language");
    btn.style.cssText = "position:fixed;top:12px;right:12px;z-index:2147483000;border:0;border-radius:24px;padding:10px 16px;background:#172554;color:#fff;font:700 14px Tahoma,Arial;box-shadow:0 3px 12px #0003;cursor:pointer";
    btn.addEventListener("click", () => {
      language = language === "ar" ? "en" : "ar";
      localStorage.setItem("pointsStaffLanguage", language);
      applyDirection();
    });
    document.body.appendChild(btn);
  }
  function start() {
    buildSwitch();
    applyDirection();
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") translateTextNode(record.target, false);
        record.addedNodes && record.addedNodes.forEach(n => {
          if (n.nodeType === 1) translateElement(n);
          else if (n.nodeType === 3) translateTextNode(n, false);
        });
      }
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
  window.PointsStaffI18n = { setLanguage(lang) { language = lang === "en" ? "en" : "ar"; localStorage.setItem("pointsStaffLanguage",language); applyDirection(); }, getLanguage(){return language;} };
})();