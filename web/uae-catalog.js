/* ATHAR 3.57.1 — UAE Authenticated Mushafs, Translations & Hadith integrated into native lists */
(function () {
  'use strict';
  const AR_T = {"albanian quran": "القرآن بالألبانية", "amharic": "الترجمة الأمهرية", "bengali": "الترجمة البنغالية", "chinese quran": "القرآن بالصينية", "chinese": "الترجمة الصينية", "english quran": "القرآن بالإنجليزية", "english": "الترجمة الإنجليزية", "filipino quran": "القرآن بالفلبينية", "folani": "الترجمة الفولانية", "france": "الترجمة الفرنسية", "german": "الترجمة الألمانية", "greek quran": "القرآن باليونانية", "hindi": "الترجمة الهندية", "indonesian": "الترجمة الإندونيسية", "italy": "الترجمة الإيطالية", "kazakh quran": "القرآن بالكازاخية", "korean quran": "القرآن بالكورية", "korean": "الترجمة الكورية", "malay": "الترجمة الملايوية", "mandariya": "ترجمة الماندرين", "nepali": "الترجمة النيبالية", "persian quran": "القرآن بالفارسية", "persian": "الترجمة الفارسية", "portugal": "الترجمة البرتغالية", "quran japan": "القرآن باليابانية", "russia": "الترجمة الروسية", "russian quran": "القرآن بالروسية", "sawahili": "الترجمة السواحيلية", "spain": "الترجمة الإسبانية", "spanish quran": "القرآن بالإسبانية", "swedish": "الترجمة السويدية", "thai": "الترجمة التايلاندية", "turkish": "الترجمة التركية", "urdu": "الترجمة الأردية", "vietnamese": "الترجمة الفيتنامية", "vietnami quran": "القرآن بالفيتنامية", "yoruba quran": "القرآن باليوروبا", "Sahih Al Bukhari ar": "صحيح البخاري (بالعربية)", "Sahih Al Bukhari en": "صحيح البخاري (بالإنجليزية)", "Maktoom mushaf full small": "مصحف مكتوم كاملًا (حجم صغير)", "MAKTOOM": "مصحف مكتوم", "BOOK 27123 1": "كتاب رقم 27123", "XBtZZ4KJJMHHxmK88YCv": "كتاب بلا عنوان"};
  const ttl = x => isAr() ? (AR_T[x.t] || x.t.replace(/^quran0*(\d+)$/i, 'مصحف رقم $1')) : x.t;
  const ITEMS = [{"id":"1MxdsGjrcTAZu4UNua7VRJBBVr3_YEYWv","t":"Sahih Al Bukhari ar","f":"Sahih_Al-Bukhari_ar.pdf","c":"hadith","mb":11.9,"e":"PDF"},{"id":"1D-A0tmgwysQXZYYC_qeYG7Q2JIPBBZIa","t":"Sahih Al Bukhari en","f":"Sahih_Al-Bukhari_en.pdf","c":"hadith","mb":5.8,"e":"PDF"},{"id":"1EUdw-eiz0QdK4RUKQPSYcf10ydx8cTWB","t":"Maktoom mushaf full small","f":"Maktoom-mushaf-full-small.pdf","c":"mushaf_qiraat","mb":158.3,"e":"PDF"},{"id":"1lh0_Hh-bblX42Wq4OsWT7utcyFAyoUcP","t":"MAKTOOM","f":"MAKTOOM.pdf","c":"mushaf_qiraat","mb":173.5,"e":"PDF"},{"id":"1U0M6kf8ZRFqnZIRcPLCCvHx_mkgUgnBu","t":"مصحف التيسير برواية السوسي عن أبي عمرو من طريق الشاطبية","f":"Quraan12612 مصحف التيسير برواية السوسي عن أبي عمرو من طريق الشاطبية.pdf","c":"mushaf_qiraat","mb":87.9,"e":"PDF"},{"id":"1znlXtjpEVH0oBE8YSUfXhUOmRDlo4Ixr","t":"مصحف التيسير بقراءة خلف البزار من طريق الدرة المضية","f":"Quraan12613 مصحف التيسير بقراءة خلف البزار من طريق الدرة المضية.pdf","c":"mushaf_qiraat","mb":75.7,"e":"PDF"},{"id":"1OiuunJo8Xnar2eefnM-I3wWlBn-wXs3A","t":"مصحف التيسير براءة ابن كثير المكي من طريق الشاطبية","f":"Quraan12614 مصحف التيسير براءة ابن كثير المكي من طريق الشاطبية.pdf","c":"mushaf_qiraat","mb":90.2,"e":"PDF"},{"id":"1BvxRSapAZ3cpFfd0bbRUhZH9XfuCqoG0","t":"مصحف التيسير بقراءة أبي جعفر المدني من طريق الدرة المضية","f":"Quraan12615 مصحف التيسير بقراءة أبي جعفر المدني من طريق الدرة المضية.pdf","c":"mushaf_qiraat","mb":79.5,"e":"PDF"},{"id":"1xwYoKH_USBJfapE-LjsOJDGXBWXzR_Aj","t":"مصحف التيسير برواية الدوري عن أبي عمرو من طريق الشاطبية","f":"Quraan12616 مصحف التيسير برواية الدوري عن أبي عمرو من طريق الشاطبية.pdf","c":"mushaf_qiraat","mb":88.6,"e":"PDF"},{"id":"1U2BBjlH6DqfddlE3yfjO8TVARj5oxlMl","t":"عطاء المعبود بقراءة عاصم بن أبي النجود","f":"Quraan12654 عطاء المعبود بقراءة عاصم بن أبي النجود.doc","c":"mushaf_qiraat","mb":3.7,"e":"DOC"},{"id":"13cimfCjsv_wnb7bZlcAFJiJ_mGVGH9qm","t":"مصحف التيسير برواية حفص عن عاصم من طريق الشاطبيةمصحف التيسير","f":"Quraan12659 مصحف التيسير برواية حفص عن عاصم من طريق الشاطبيةمصحف التيسير.pdf","c":"mushaf_qiraat","mb":74.5,"e":"PDF"},{"id":"1bDiGUxkvSgc-mup0aCxis4kZ7z8iG_0f","t":"مصحف التيسير بقراءة عاصم","f":"Quraan12771 مصحف التيسير بقراءة عاصم.pdf","c":"mushaf_qiraat","mb":75.4,"e":"PDF"},{"id":"1q9SzQGiFaGsCYew4X4x9HY7YXxiigLfN","t":"مصحف التيسير بقراءة الكسائي","f":"Quraan12772 مصحف التيسير بقراءة الكسائي.pdf","c":"mushaf_qiraat","mb":87.4,"e":"PDF"},{"id":"1y9FOShJGBt_awXJSrY5yh8xWX3sA3Fat","t":"مصحف التيسير بقراءة الإمام أبي جعفر","f":"Quraan12773 مصحف التيسير بقراءة الإمام أبي جعفر.pdf","c":"mushaf_qiraat","mb":73.3,"e":"PDF"},{"id":"1mXTSv5oP5xSx9l7fyz218ycjMNgsL85v","t":"مصحف التيسير برواية خلف عن حمزة","f":"Quraan12775 مصحف التيسير برواية خلف عن حمزة.pdf","c":"mushaf_qiraat","mb":88.8,"e":"PDF"},{"id":"1mPZtTN_j6o0T6O5QICjj9IPHXDlkqcrk","t":"مصحف التيسير بقراءة الإمام ابي جعفر من طريق الدرة","f":"Quraan12776 مصحف التيسير بقراءة الإمام ابي جعفر من طريق الدرة.pdf","c":"mushaf_qiraat","mb":74.9,"e":"PDF"},{"id":"1TNz_fsizx2qB2IILsZeLTd24QsMI_LW_","t":"مصحف التيسير برواية الإمام قالون عن نافع","f":"Quraan12777 مصحف التيسير برواية الإمام قالون عن نافع.pdf","c":"mushaf_qiraat","mb":79.3,"e":"PDF"},{"id":"1GyNJVtLqsZcEKiR7HeyrHh5YK9o-gfSy","t":"مصحف الجماهيرية برواية الإمام قالون","f":"Quraan12779 مصحف الجماهيرية برواية الإمام قالون.pdf","c":"mushaf_qiraat","mb":62.1,"e":"PDF"},{"id":"11lR4AEHYfAIAVV-SDgG8HNpZex5pnv_b","t":"مصحف برواية السوسي عن أبي عمرو","f":"Quraan12817 مصحف برواية السوسي عن أبي عمرو.pdf","c":"mushaf_qiraat","mb":4,"e":"PDF"},{"id":"14B_Qmd6l6fsb0c6EkE5KAnON8thn7RRV","t":"BOOK 27123 1","f":"BOOK_27123_1.pdf","c":"other_book","mb":363.1,"e":"PDF"},{"id":"17jWIKECJ1gE3HHHHJwhRv3ubuV44ekY3","t":"quran00158","f":"quran00158.pdf","c":"other_book","mb":2.6,"e":"PDF"},{"id":"1VzX0Sc85x_JPmLYIBuDzKC2kgkSkMCpJ","t":"quran00172","f":"quran00172.pdf","c":"other_book","mb":1.7,"e":"PDF"},{"id":"1IMPLGFUYhoXqrPTNy3qwDEqPAqXfvBAt","t":"quran03218","f":"quran03218.pdf","c":"other_book","mb":14.5,"e":"PDF"},{"id":"1I4NHWFQQ2G5lBjhpuP1Jp7WxuMfbdtFd","t":"quran09793","f":"quran09793.pdf","c":"other_book","mb":146,"e":"PDF"},{"id":"1fDlHx78EHK5T5nQOm1R8QUhe2ThIhxpv","t":"quran09794","f":"quran09794.pdf","c":"other_book","mb":154.5,"e":"PDF"},{"id":"1HNI08bQrzUA71f5KY8gmVysCUndZWkQb","t":"quran09809","f":"quran09809.pdf","c":"other_book","mb":94.7,"e":"PDF"},{"id":"1L2903xs9EN40JEHrEh_421yJqnGpAMOS","t":"quran09812","f":"quran09812.pdf","c":"other_book","mb":91.5,"e":"PDF"},{"id":"16s-7N9mHAUNl1uu3XwRNWemPewIw6oEL","t":"quran09813","f":"quran09813.pdf","c":"other_book","mb":94.3,"e":"PDF"},{"id":"1zZNDmpfSjVn63hvLpFqNERdSD0Oso3WV","t":"quran09814","f":"quran09814.pdf","c":"other_book","mb":105.3,"e":"PDF"},{"id":"1f-Rz2Ebpl_rcP6zEZU-qmwDTzmAemviG","t":"quran10057","f":"quran10057.pdf","c":"other_book","mb":40.3,"e":"PDF"},{"id":"1z_L-j5Xe4E_1XKRZQqSkXsR_wZ32RZgt","t":"quran10075","f":"quran10075.pdf","c":"other_book","mb":139.9,"e":"PDF"},{"id":"1KgOgvxgqm5D3AgDI2sL_ZlSqG0fnfPVH","t":"quran11308","f":"quran11308.pdf","c":"other_book","mb":98.3,"e":"PDF"},{"id":"1GWKjPINOu1Wv9tah5S1NRl6Uyh_J1_a_","t":"quran11512","f":"quran11512.pdf","c":"other_book","mb":4.6,"e":"PDF"},{"id":"1eJOekoNqa1dH9nXUWKcg0hov3D1EzFTD","t":"XBtZZ4KJJMHHxmK88YCv","f":"XBtZZ4KJJMHHxmK88YCv.pdf","c":"other_book","mb":2.5,"e":"PDF"},{"id":"1huE7YP4Dir8L2tgiTjO373ZWT0zpxAPH","t":"albanian quran","f":"albanian-quran.pdf","c":"translation","mb":38.9,"e":"PDF"},{"id":"1K0vSd8B3-Ckzw_GcCVJElNzG3HuPDHcg","t":"amharic","f":"amharic.pdf","c":"translation","mb":14.1,"e":"PDF"},{"id":"1EX2hhaTlHmNxdE5Lu7OYSyKu4QBvY1s0","t":"bengali","f":"bengali.pdf","c":"translation","mb":317.8,"e":"PDF"},{"id":"1QZMTM8AcSIM6cxi2-V7p0iNQsFzyaRgc","t":"chinese quran","f":"chinese-quran.pdf","c":"translation","mb":168.3,"e":"PDF"},{"id":"1CYYC4gcLzkBCR1cc55jXMQGY4E6espLS","t":"chinese","f":"chinese.pdf","c":"translation","mb":14,"e":"PDF"},{"id":"1fpPrTEzpHmbLpccZ5rBqdtNrbrYwf3W6","t":"english quran","f":"english-quran.pdf","c":"translation","mb":119.5,"e":"PDF"},{"id":"1DuJGDw8UEWjGmozIFPkuzJ3SpwGAaAIl","t":"english","f":"english.pdf","c":"translation","mb":2.5,"e":"PDF"},{"id":"1RAJeiiCfQ67VTiUgf0orqYd3_f-ROZKu","t":"filipino quran","f":"filipino-quran.pdf","c":"translation","mb":28.7,"e":"PDF"},{"id":"1hqU4dJVQk_SPc10DHjBoJli_Xyg3CCvq","t":"folani","f":"folani.pdf","c":"translation","mb":306.2,"e":"PDF"},{"id":"1MBW7wEuqL1zhg2bu443X_x4Krm-TVu7p","t":"france","f":"france.pdf","c":"translation","mb":31.2,"e":"PDF"},{"id":"1dCttOd6tjZ0Z-oL62k6HBRqIY2NP17ZY","t":"german","f":"german.pdf","c":"translation","mb":423.9,"e":"PDF"},{"id":"1X2g2YG5GvYZYGKSzc-mEh2xMVlIw6ZY0","t":"greek quran","f":"greek-quran.pdf","c":"translation","mb":25,"e":"PDF"},{"id":"1_ilR_1IILeY8StKuGjPeyF8gnbBn-_NY","t":"hindi","f":"hindi.pdf","c":"translation","mb":219.5,"e":"PDF"},{"id":"1Hw_5j9BZF4vWj-VUs4x4mEiM0YUIwduR","t":"indonesian","f":"indonesian.pdf","c":"translation","mb":557.3,"e":"PDF"},{"id":"1G5W9kGnq3exGNidRzlWE0U_g8Ea1tUSf","t":"italy","f":"italy.pdf","c":"translation","mb":17.7,"e":"PDF"},{"id":"1AQFJx8cnTiiqo2s4Sh4ezV2RwQCZW1Bv","t":"kazakh quran","f":"kazakh-quran.pdf","c":"translation","mb":28.2,"e":"PDF"},{"id":"1FHGoC2UQ27Gztt-VaZ_jZF5kTcX8OGpy","t":"korean quran","f":"korean-quran.pdf","c":"translation","mb":34.9,"e":"PDF"},{"id":"1QhGtJKsgSsDi491mtahD8IRI5wi8m6IQ","t":"korean","f":"korean.pdf","c":"translation","mb":27.4,"e":"PDF"},{"id":"1I9Acl9PfkTLq4nVs7QMdONDFEyQP7TkJ","t":"malay","f":"malay.pdf","c":"translation","mb":224.4,"e":"PDF"},{"id":"1wVGfQgxuVFYTx2X0_cKTDeBoUM-xWoNW","t":"mandariya","f":"mandariya.pdf","c":"translation","mb":325.1,"e":"PDF"},{"id":"17faY3pU50FVbX5WBz2F-YktJv8Sw6e_S","t":"nepali","f":"nepali.pdf","c":"translation","mb":135.2,"e":"PDF"},{"id":"1aLVHpdpzsVmyrbTGFghWkcoxrj7dvN23","t":"persian quran","f":"persian-quran.pdf","c":"translation","mb":30.8,"e":"PDF"},{"id":"1MZkZAoGwTuLzGt6wS3VbpjoeqtYOyPuq","t":"persian","f":"persian.pdf","c":"translation","mb":298.8,"e":"PDF"},{"id":"1L7P1mR-Y2KLq3r_mlCXJBRTlknyWB1Gq","t":"portugal","f":"portugal.pdf","c":"translation","mb":19.7,"e":"PDF"},{"id":"1VqY299aRZ_Ratj5v_27dwwgDMHmLQEEm","t":"quran japan","f":"quran-japan.pdf","c":"translation","mb":1.6,"e":"PDF"},{"id":"1EBKSOX9a1NbhpTpznIZ5OXjO-i7uTyaR","t":"russia","f":"russia.pdf","c":"translation","mb":22,"e":"PDF"},{"id":"1vu-2s1aLbwuDo73YLK92w9ci8f9Rk3T5","t":"russian quran","f":"russian-quran.pdf","c":"translation","mb":86.8,"e":"PDF"},{"id":"1WyjlZMVVcc5GysyXlfZArECLONPnGG2V","t":"sawahili","f":"sawahili.pdf","c":"translation","mb":23.7,"e":"PDF"},{"id":"1SsOLxjzzmZHD8tV4cZFLAqDIoykhFNx3","t":"spain","f":"spain.pdf","c":"translation","mb":26.3,"e":"PDF"},{"id":"1zzfBwukh5F_29yCglDpsozDGSuZujzF0","t":"spanish quran","f":"spanish-quran.pdf","c":"translation","mb":28.8,"e":"PDF"},{"id":"13BKVu78pA1n40IpZ4Lg-L8TojLJrYraO","t":"swedish","f":"swedish.pdf","c":"translation","mb":22.7,"e":"PDF"},{"id":"1bYhLT4-YvrZGkEzM4oHToFOTq0WGKoTG","t":"thai","f":"thai.pdf","c":"translation","mb":309.6,"e":"PDF"},{"id":"17dkjW0cgd6B3ZilP0O1P1a5FQS5J1-u1","t":"turkish","f":"turkish.pdf","c":"translation","mb":177.9,"e":"PDF"},{"id":"1Aw6RnhB9rMvAfiR0YY31PBM5M1YbSNlt","t":"urdu","f":"urdu.pdf","c":"translation","mb":352.9,"e":"PDF"},{"id":"1_VfxnSZK1Pnq8j3WR_ED4EgnRM_QHcQT","t":"vietnamese","f":"vietnamese.pdf","c":"translation","mb":351.9,"e":"PDF"},{"id":"1gy0zKe_zHc89QeuaKde3_swpUlXcVL-x","t":"vietnami quran","f":"vietnami-quran.pdf","c":"translation","mb":180.9,"e":"PDF"},{"id":"13v9-ReMzlr7CqxmINM0aqi_WTCbGEwSg","t":"yoruba quran","f":"yoruba-quran.pdf","c":"translation","mb":23.3,"e":"PDF"}];
  const isAr = () => (document.documentElement.lang || '').startsWith('ar') || document.documentElement.dir === 'rtl';
  const L = (ar, en) => (isAr() ? ar : en);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function injectCSS() {
    if (document.getElementById('uae-native-css')) return;
    const s = document.createElement('style');
    s.id = 'uae-native-css';
    s.textContent = [
      '.uae-sec{margin:16px 0 8px}',
      '.uae-sec-h{font-size:14px;font-weight:700;opacity:.75;margin:0 4px 8px;display:flex;align-items:center;justify-content:space-between}',
      '.uae-grid{display:flex;flex-direction:column;gap:8px}',
      '.uae-row{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;border:1px solid var(--line,rgba(128,128,128,.2));background:var(--card,rgba(255,255,255,.04))}',
      '.uae-cov{flex:none;width:44px;height:58px;border-radius:8px;background:linear-gradient(155deg,#0f6b53,#0a3f32);color:#f5e6c8;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;font-weight:800;letter-spacing:.4px;box-shadow:0 3px 10px rgba(0,0,0,.22)}',
      '.uae-cov.tr{background:linear-gradient(155deg,#1d4e89,#0e294a)}',
      '.uae-cov.hd{background:linear-gradient(155deg,#6b3d1e,#3b1f0d)}',
      '.uae-cov.ob{background:linear-gradient(155deg,#434a54,#23272e)}',
      '.uae-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}',
      '.uae-t{font-size:14px;font-weight:700;line-height:1.3;word-break:break-word}',
      '.uae-m{font-size:12px;opacity:.7}',
      '.uae-acts{flex:none;display:flex;gap:6px;flex-wrap:wrap}',
      '.uae-btn{display:inline-flex;align-items:center;justify-content:center;padding:6px 10px;border-radius:9px;font-size:13px;font-weight:600;text-decoration:none;cursor:pointer;border:1px solid var(--line,rgba(128,128,128,.3));background:transparent;color:inherit;white-space:nowrap}',
      '.uae-btn.pri{background:var(--accent,#0f6b53);color:var(--accentInk,#fff);border-color:transparent}',
      '.uae-ov{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.65);backdrop-filter:blur(6px);display:flex;flex-direction:column;padding:12px;box-sizing:border-box}',
      '.uae-dlg{background:var(--bg,#121417);color:var(--ink,#f3f4f6);border:1px solid var(--line,rgba(255,255,255,.14));border-radius:18px;width:100%;max-width:780px;height:100%;max-height:92vh;margin:auto;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45)}',
      '.uae-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,rgba(128,128,128,.2))}',
      '.uae-x{border:1px solid var(--line,rgba(128,128,128,.3));background:transparent;color:inherit;border-radius:10px;padding:6px 11px;cursor:pointer;font-size:14px}',
      '.uae-frame{flex:1;width:100%;border:0;background:#111}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function openPreview(item) {
    injectCSS();
    const ov = document.createElement('div');
    ov.className = 'uae-ov';
    ov.dir = isAr() ? 'rtl' : 'ltr';
    const previewUrl = 'https://drive.google.com/file/d/' + item.id + '/preview';
    const viewUrl = 'https://drive.google.com/file/d/' + item.id + '/view';
    const dlUrl = 'https://drive.google.com/uc?export=download&id=' + item.id;
    ov.innerHTML =
      '<div class="uae-dlg">' +
        '<div class="uae-hd">' +
          '<b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px">' + esc(ttl(item)) + '</b>' +
          '<div style="display:flex;gap:6px;flex:none">' +
            '<a class="uae-btn" href="' + viewUrl + '" target="_blank" rel="noopener">' + L('فتح', 'Open') + '</a>' +
            '<a class="uae-btn pri" href="' + dlUrl + '" target="_blank" rel="noopener">' + L('تنزيل', 'Download') + '</a>' +
            '<button class="uae-x" data-close>✕</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="uae-frame" src="' + previewUrl + '" allow="autoplay"></iframe>' +
      '</div>';
    ov.querySelector('[data-close]').onclick = () => ov.remove();
    ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
    document.body.appendChild(ov);
  }

  function buildSection(title, catKey, covCls, covTxt) {
    const list = ITEMS.filter(x => x.c === catKey);
    if (!list.length) return null;
    const sec = document.createElement('section');
    sec.className = 'uae-sec';
    sec.dataset.uaeCat = catKey;
    const hd = document.createElement('div');
    hd.className = 'uae-sec-h';
    hd.innerHTML = '<span>' + esc(title) + '</span><span>' + list.length + '</span>';
    sec.appendChild(hd);
    const grid = document.createElement('div');
    grid.className = 'uae-grid';
    list.forEach(item => {
      const row = document.createElement('div');
      row.className = 'uae-row';
      const dlUrl = 'https://drive.google.com/uc?export=download&id=' + item.id;
      row.innerHTML =
        '<div class="uae-cov ' + covCls + '"><span>' + covTxt + '</span><span>' + esc(item.e) + '</span></div>' +
        '<div class="uae-info"><div class="uae-t">' + esc(ttl(item)) + '</div><div class="uae-m">' + item.mb + ' MB</div></div>' +
        '<div class="uae-acts">' +
          '<button class="uae-btn pri" data-prev>' + L('معاينة', 'Preview') + '</button>' +
          '<a class="uae-btn" href="' + dlUrl + '" target="_blank" rel="noopener">' + L('تنزيل', 'Download') + '</a>' +
        '</div>';
      row.querySelector('[data-prev]').onclick = () => openPreview(item);
      grid.appendChild(row);
    });
    sec.appendChild(grid);
    return sec;
  }

  function activeView() {
    try {
      const c = window.__AX && window.__AX.cur;
      if (typeof c === 'function') return String(c() || '');
      if (c && typeof c === 'object' && c.r) return String(c.r);
    } catch {}
    return (window.ATHAR_MAP.hash() || '').replace(/^#/, '').split('?')[0];
  }

  function findHost() {
    const v = document.querySelector('#view, main, .screen, #app > div');
    return v || document.body;
  }

  function mount() {
    const route = activeView();
    const host = findHost();
    if (!host) return;
    const isMushaf = /^(gw2q|mushaf|quran)$/i.test(route);
    const isLib = /^(glib|library)$/i.test(route);
    const isHadith = /^(hadith|ghadith)$/i.test(route);
    if (!isMushaf && !isLib && !isHadith) return;
    if (host.querySelector('[data-uae-mounted="' + route + '"]')) return;
    injectCSS();
    const wrap = document.createElement('div');
    wrap.dataset.uaeMounted = route;
    if (isMushaf) {
      const s = buildSection(L('مصاحف الإمارات والقراءات (Google Drive)', 'UAE Authenticated Mushafs & Qiraat'), 'mushaf_qiraat', '', 'مصحف');
      if (s) wrap.appendChild(s);
    } else if (isLib) {
      const s1 = buildSection(L('ترجمات القرآن (Google Drive)', 'Quran Translations'), 'translation', 'tr', isAr() ? 'ترجمة' : 'TR');
      const s2 = buildSection(L('الحديث الشريف (Google Drive)', 'Hadith Books'), 'hadith', 'hd', 'حديث');
      const s3 = buildSection(L('كتب ومصاحف إضافية (Google Drive)', 'Additional Books'), 'other_book', 'ob', 'PDF');
      [s1, s2, s3].forEach(s => { if (s) wrap.appendChild(s); });
    } else if (isHadith) {
      const s2 = buildSection(L('الحديث الشريف (Google Drive)', 'Hadith Books'), 'hadith', 'hd', 'حديث');
      if (s2) wrap.appendChild(s2);
    }
    if (wrap.children.length) host.appendChild(wrap);
  }

  window.__UAE_CATALOG_COUNT = ITEMS.length;
  window.__uaeMount = mount;
  window.__uaePreview = openPreview;

  const mo = new MutationObserver(() => { try { mount(); } catch {} });
  if (document.body) { mo.observe(document.body, { childList: true, subtree: true }); mount(); }
  else document.addEventListener('DOMContentLoaded', () => { mo.observe(document.body, { childList: true, subtree: true }); mount(); });
})();
