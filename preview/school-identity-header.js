/* POINTS unified school identity header — preview branch only.
   Resolves identity from the signed-in user's school profile.
   Homework certificate design and POINTS logo are explicitly excluded. */
(function () {
  'use strict';
  if (window.__POINTS_SCHOOL_HEADER_INSTALLED__) return;
  window.__POINTS_SCHOOL_HEADER_INSTALLED__ = true;
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const profile = () => window.firebaseProfile || window.currentProfile || window.userProfile || {};
  function resolve() {
    const p = profile();
    const schoolId = String(p.schoolId || (window.firebaseCurrentUser && window.firebaseCurrentUser.uid === window.GLOBAL_ADMIN_UID ? 'main' : '')).trim();
    const name = String(p.schoolName || p.school || p.organizationName || (schoolId === 'main' ? 'أحمد بن راشد المريخي الابتدائية للبنين' : '')).trim();
    const logo = [p.schoolLogoUrl,p.schoolLogo,p.logoUrl,p.logo,p.schoolLogoDataUrl,p.logoDataUrl].map(x => String(x || '').trim()).find(x => /^(https?:\/\/|data:image\/(?:png|jpeg|jpg|webp|gif);base64,)/i.test(x)) || '';
    return {schoolId, name: name || 'المدرسة المرتبطة بالحساب', logo};
  }
  const fallbackMark = '<svg viewBox="0 0 64 64" role="img" aria-label="شعار المدرسة" xmlns="http://www.w3.org/2000/svg"><path d="M32 4 55 13v18c0 14-9 23-23 29C18 54 9 45 9 31V13z" fill="#f8fafc" stroke="#8a1538" stroke-width="3"/><path d="M17 27 32 18l15 9v17H17z" fill="#8a1538"/><path d="M23 30h18v14H23z" fill="#fff"/><path d="M32 30v14" stroke="#8a1538" stroke-width="2"/></svg>';
  const mark = logo => logo ? '<img src="' + esc(logo) + '" alt="شعار المدرسة">' : fallbackMark;
  function header(title) {
    const b = resolve();
    return '<header class="points-school-header" dir="rtl"><div class="points-school-mark">' + mark(b.logo) + '</div><div class="points-school-name">' + esc(b.name) + '</div><div class="points-school-mark">' + mark(b.logo) + '</div>' + (title ? '<div class="points-school-report-title">' + esc(title) + '</div>' : '') + '</header>';
  }
  const css = '<style>.points-school-header{display:grid;grid-template-columns:68px minmax(0,1fr) 68px;gap:12px;align-items:center;margin:0 0 22px;padding:10px 4px;direction:rtl;page-break-inside:avoid}.points-school-mark{width:62px;height:62px;display:flex;align-items:center;justify-content:center;margin:auto}.points-school-mark img,.points-school-mark svg{width:100%;height:100%;object-fit:contain}.points-school-name{border:2px solid #8a1538;border-radius:14px;padding:13px 10px;text-align:center;font-weight:800;font-size:18px;color:#17324d;min-width:0}.points-school-report-title{grid-column:1/-1;text-align:center;font-size:19px;font-weight:800;margin-top:8px;color:#17324d}@media(max-width:520px){.points-school-header{grid-template-columns:48px minmax(0,1fr) 48px;gap:6px}.points-school-mark{width:44px;height:44px}.points-school-name{font-size:14px;padding:9px 5px}}@media print{.points-school-header{break-inside:avoid}}</style>';
  window.POINTS_SCHOOL_IDENTITY = {resolve, buildHeader:header};
  function apply() {
    document.querySelectorAll('[data-points-school-header]').forEach(n => { if (!n.dataset.pointsHeaderDone) { n.innerHTML = header(n.getAttribute('data-report-title') || ''); n.dataset.pointsHeaderDone = '1'; } });
    document.querySelectorAll('[data-points-school-name]').forEach(n => n.textContent = resolve().name);
    document.querySelectorAll('[data-points-school-logo]').forEach(n => { const b=resolve(); if (b.logo && n.tagName==='IMG') { n.src=b.logo; n.hidden=false; } });
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply); else apply();
  const originalOpen=window.open;
  window.open=function() {
    const child=originalOpen.apply(this,arguments);
    if (!child) return child;
    try {
      const originalWrite=child.document.write.bind(child.document);
      child.document.write=function(markup) {
        let output=String(markup == null ? '' : markup);
        const isHomeworkCertificate=/شهادات التقدير|Classroom Follow Up, Points & Motivations|class="school-logo"/i.test(output);
        if (!isHomeworkCertificate && /<body\b[^>]*>/i.test(output)) {
          const m=output.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
          const title=m ? m[1].replace(/<[^>]*>/g,'').trim() : '';
          output=output.replace(/(<body\b[^>]*>)/i,'$1'+css+header(title));
        }
        return originalWrite(output);
      };
    } catch(e) { console.warn('POINTS school header attach failed:',e); }
    return child;
  };
  window.addEventListener('load',apply);
})();