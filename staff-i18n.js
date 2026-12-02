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

    "تحليل درجات":"Grade Analysis",
    "تحليل درجات منتصف الفصل الدراسي الأول":"Midterm 1 Grade Analysis",
    "تحليل درجات نهاية الفصل الدراسي الأول":"Final 1 Grade Analysis",
    "تحليل درجات منتصف الفصل الدراسي الثاني":"Midterm 2 Grade Analysis",
    "تحليل درجات نهاية الفصل الدراسي الثاني":"Final 2 Grade Analysis",
    "الطلبة الراسبون في كل معيار في منتصف الأول":"Students Below Standard in Each Midterm 1 Criterion",
    "الطلبة الراسبون في كل معيار في نهاية الأول":"Students Below Standard in Each Final 1 Criterion",
    "الطلبة الراسبون في كل معيار في منتصف الثاني":"Students Below Standard in Each Midterm 2 Criterion",
    "الطلبة الراسبون في كل معيار في نهاية الثاني":"Students Below Standard in Each Final 2 Criterion",
    "الفصل الدراسي الأول":"First Semester",
    "الفصل الدراسي الثاني":"Second Semester",
    "الخامس":"Grade 5",
    "السادس":"Grade 6",
    "يوم":"Day",
    "شهر":"Month",
    "أسبوع":"Week",
    "فصل دراسي":"Semester",
    "فترة مخصصة":"Custom Period",
    "فترة مخصصة (اختر تاريخ البداية والنهاية)":"Custom Period (select start and end dates)",
    "أوراق عمل علاجية":"Remedial Worksheets",
    "الكتاب المدرسي":"Textbook",
    "بطاقات الكلمات (Flashcards)":"Flashcards",
    "القصص المصورة":"Illustrated Stories",
    "الأنشطة التفاعلية":"Interactive Activities",
    "الألعاب التعليمية":"Educational Games",
    "العروض التقديمية (بوربوينت)":"Presentations (PowerPoint)",
    "المقاطع التعليمية المرئية":"Educational Videos",
    "التسجيلات الصوتية":"Audio Recordings",
    "السبورة الذكية":"Smart Board",
    "المكتبة المدرسية":"School Library",
    "المواقع التعليمية":"Educational Websites",
    "ضعيف الأداء":"Weak Performance",
    "متدني الأداء":"Below-Average Performance",
    "متوسط الأداء":"Average Performance",
    "مرتفع الأداء":"High Performance",
    "عالي الأداء":"Outstanding Performance",
    "منقطع":"Discontinued",
    "طالب منقطع":"Discontinued Student",
    "غائب":"Absent",
    "غائب عن الاختبار؛ لا توجد درجة حتى تفعيل الرصد":"Absent from the test; no score until grading is enabled",
    "المتوسط الحسابي":"Average",
    "أعلى درجة":"Highest Score",
    "أقل درجة":"Lowest Score",
    "الطلاب ذوي الأداء المرتفع":"High-Performing Students",
    "الطلاب ذوي الأداء المتوسط":"Average-Performing Students",
    "الطلاب ذوي الأداء المتدني":"Below-Average Students",
    "عدد الناجحين":"Number of Passing Students",
    "نسبة النجاح %":"Pass Rate %",
    "نسبة التحصيل %":"Achievement Rate %",
    "نوع الخطة:":"Plan Type:",
    "طالب":"Student",
    "خطة جماعية للطلاب":"Group Student Plan",
    "منتصف التقييمات":"Midpoint Assessment",
    "توقيع المدير":"Principal's Signature",
    "التوقيع":"Signature",
    "اضغط هنا للصق التوقيع":"Click here to paste the signature",
    "المراجعة الأولى":"Review 1",
    "المراجعة الثانية":"Review 2",
    "المراجعة الثالثة":"Review 3",
    "الأولى":"First",
    "أقل من 50%":"Below 50%",
    "من 50% إلى أقل من 70%":"50% to below 70%",
    "من 70% إلى أقل من 90%":"70% to below 90%",
    "من 90% إلى أقل من 95%":"90% to below 95%",
    "95% فأعلى":"95% and above",
    "متحققة":"Achieved",
    "غير متحققة":"Not Achieved",
    "لا توجد بيانات":"No data available",
    "لا توجد معايير.":"No criteria available.",
    "لا توجد بيانات.":"No data available.",
    "عن البرنامج":"About the Program",
    "ضع المعلومات هنا":"Enter information here",
    "تغيير الاختبار إلى:":"Change assessment to:",
    "السياق الجديد:":"New context:",
    "🎯 التواصل الذكي حسب الأداء":"🎯 Smart Communication by Performance",
    "اختر فترة الاختبار أولًا.":"Select the assessment period first.",
    "تعذر الوصول إلى درجات المتابعة الأكاديمية. أعد تحميل البرنامج وحاول مرة أخرى.":"Could not access academic follow-up scores. Reload the program and try again.",
    "تعذر تحديد بيانات الصف أو الاختبار.":"Could not identify the class or assessment data.",
    "حلل فترة الاختبار أولًا.":"Analyze the assessment period first.",
    "لا يوجد طلاب مكتملة درجاتهم في هذه الفئة.":"There are no students with completed scores in this category.",
    "تم الإرسال":"Sent",
    "تم تسجيل":"Recorded",
    "لا يوجد طلاب في الفئة المحددة.":"There are no students in the selected category.",
    "اكتب نص الرسالة أولًا.":"Enter the message text first.",
    "تعذر فتح تطبيق البريد. تحقق من إعداد تطبيق البريد الافتراضي.":"Could not open the email application. Check your default mail app settings.",
    "نسخ اسم واحد في كل مرة ثم اختياره في BCC":"Copy one name at a time, then select it in BCC",
    "لا يوجد طلاب في فئة الأداء المحددة.":"There are no students in the selected performance category.",
    "اكتملت قائمة الأسماء. اضغط «إعادة القائمة» للبدء من جديد.":"The name list is complete. Click “Reset List” to start again.",
    "لا توجد أسماء":"No names available",
    "لا يوجد طلاب في هذه الفئة.":"There are no students in this category.",
    "اسمح بالنوافذ المنبثقة لموقع POINTS ثم أعد المحاولة.":"Allow pop-ups for POINTS, then try again.",
    "تعذر نسخ الاسم تلقائيًا. حاول مرة أخرى.":"Could not copy the name automatically. Try again.",
    "📋 نسخ الاسم الأول إلى BCC":"📋 Copy First Name to BCC",
    "📧 بريد":"📧 Email",
    "💬 واتساب":"💬 WhatsApp",
    "🎓 تعليم قطر":"🎓 Qatar Education",
    "📋 نسخ الاسم التالي":"📋 Copy Next Name",
    "إعادة القائمة":"Reset List"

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
    if (el.matches("script,style,textarea,input,option[data-keep-original]")) {
      // Form controls have no translatable child text, but their UI attributes are handled below.
    } else if (!el.hasAttribute("data-i18n-original")) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(node => translateTextNode(node, true));
    }
    ["placeholder","title","aria-label","value"].forEach(attr => {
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
      style.textContent = "body.points-language-en #points-language-switch{right:auto!important;left:12px!important}body.points-language-en .modal-content{direction:ltr!important;text-align:left}body.points-language-en .search-box input,body.points-language-en .message-textarea{direction:ltr;text-align:left}body.points-language-en .dropdown-content{right:auto;left:0}body.points-language-en .table th:nth-child(2),body.points-language-en .table td:nth-child(2){text-align:left;padding-left:30px;padding-right:12px}";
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