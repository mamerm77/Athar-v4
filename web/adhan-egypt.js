/* 3.63: the adhan by famous Egyptian reciters, chosen by the person and kept on the phone.
   ATHAR does not host these recordings: each comes from the public collection github.com/Kiwifu/adhan-mp3, at one fixed version,
   and is accepted only if its SHA-256 matches. The collection says it is free for Islamic apps but names no licence: rights still to be confirmed. */
(function () {
  'use strict';
  const SRC = 'https://github.com/Kiwifu/adhan-mp3', BASE = 'https://raw.githubusercontent.com/Kiwifu/adhan-mp3/b9180a2bb769f74cff8e378ef2cc7aaf8db5cd5b/';
  /* id, Arabic, English, Fajr?, seconds, bytes, level (evens out very loud recordings), file, fingerprint */
  const LIST = [
    ["refaat", "محمد رفعت", "Muhammad Rifaat", 0, 204, 411318, 0.84, "Muhammad_Refaat_-_Cairo_(محمد_رفعت_-_القاهرة).mp3", "087aa2b27f1ddf13d699076bb463b8fad5a550996d7fe4132828be4b166de3e3"],
    ["basit1", "عبد الباسط عبد الصمد", "Abdul Basit Abdus Samad", 0, 189, 4539857, 0.99, "Abdulbasit_Abdusamad_4_-_Egypt_(عبد_الباسط_عبد_الصمد_-_مصر).mp3", "ae1483e797641ddd72d04c8981512e7b02107c4d3bdc2a6cb327a37b911a7537"],
    ["basit2", "عبد الباسط عبد الصمد (2)", "Abdul Basit Abdus Samad (2)", 0, 187, 4495998, 1, "Abdulbasit_Abdusamad_3_-_Egypt_(عبد_الباسط_عبد_الصمد_-_مصر).mp3", "b18b7becd78d9d5ac5e9b79c3c831682b5aeaeed307ba45a82a382ce43e4cc90"],
    ["minshawi", "محمد صديق المنشاوي", "Muhammad Siddiq al-Minshawi", 0, 252, 503264, 1, "Mohamed_Siddiq_El-Minshawi_-_Egypt_1_(محمد_صديق_المنشاوي_-_مصر).mp3", "95b48f013fa9f611922cc9edabc576734fc7e0cf0fce0ccf86c53960b975233a"],
    ["husary", "محمود خليل الحصري", "Mahmoud Khalil al-Husary", 0, 128, 258926, 1, "Mahmoud_Khalil_Al_Hussary_-_Cairo_(محمود_خليل_الحصري_-_القاهرة).mp3", "98bd35664e8cd84b884b197169d8b01948ea2b9e70e8f652ac2814865d4bc0e4"],
    ["mustafa", "مصطفى إسماعيل", "Mustafa Ismail", 0, 184, 739896, 0.42, "Mustafa_Ismail_-_Egypt_(مصطفى_إسماعيل_-_مصر).mp3", "d769f18083cb05c2a26183d0a8495d4ecd76f60da4fc7013aa71ff313da69992"],
    ["banna", "محمود علي البنا", "Mahmoud Ali al-Banna", 0, 166, 335954, 0.76, "Mahmoud_Ali_Al_Banna_-_Cairo_(محمود_علي_البنا_-_القاهرة).mp3", "3d68f1f2bbb979b0666b822524a31a259b90c7318bc2d7390bad68a2544860d9"],
    ["shuaisha", "أبو العينين شعيشع", "Abu al-Aynayn Shu‘aysha‘", 0, 237, 477002, 0.72, "Abul_Ainain_Shuaisha_-_Cairo_(أبو_العينين_شعيشع_-_القاهرة).mp3", "402e1694043248b0b68a3cfc8b16d32b9cd3f4ae90b50003b324b0ebf3b38e15"],
    ["toubar", "نصر الدين طوبار", "Nasr al-Din Tubar", 0, 264, 4231673, 1, "Nasreddine_Toubar_(نصر_الدين_طوبار).mp3", "f05bbb0863c8651fca87aacf3ee25d4f37b0bdd136bf730e8217d2732dd5f831"],
    ["naqsh", "سيد النقشبندي", "Sayyid al-Naqshabandi", 0, 137, 2219550, 0.63, "Sheikh_Al_Naqshbandi_(الشيخ_النقشبندى).mp3", "43252e1d34df81554691dc1366ee310fdfe7781d1544089f2b8b064499d2f573"],
    ["nuaina", "أحمد نعينع", "Ahmad Nu‘ayna‘", 0, 210, 424140, 0.82, "Ahmed_Nuinaa_2_-_Cairo_(أحمد_نعينع_-_القاهرة).mp3", "98877b9a7d3f14514e6a63c09d5eb5e9c59790ebbbf8cfc0c835d4e00a1c207a"],
    ["basitf", "عبد الباسط عبد الصمد", "Abdul Basit Abdus Samad", 1, 193, 3095800, 0.27, "Abdulbasit_Abdusamad_7_-_Fajr_Egypt_(عبد_الباسط_عبد_الصمد_-_فجر_مصر).mp3", "1c01b45b4137fa9bba2007ed66ecb321f29631cf545d22105161a8ad69f8e184"],
    ["toubarf", "نصر الدين طوبار", "Nasr al-Din Tubar", 1, 288, 4653465, 1, "Fajr_Adhan_by_Nasreddine_Toubar_(اذان_الفجر_بصوت_نصر_الدين_طوبار).mp3", "16eb67a2dc8bdaf01f57c8a84c7f86107f53bb0e0cd5747536e1e20eea310231"]
  ];
  const got = new Map(); let au = null, now = '';
  const load = async r => { if (got.has(r[0])) return got.get(r[0]); const res = await fetch(BASE + encodeURIComponent(r[7]), { signal: AbortSignal.timeout(90000) }); if (!res.ok) throw new Error('net'); const b = await res.arrayBuffer();
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join(''); if (h !== r[8]) throw new Error('sum'); const f = new File([b], r[7], { type: 'audio/mpeg', lastModified: 1 }); got.set(r[0], f); return f; };
  const hush = () => { if (au) { au.pause(); URL.revokeObjectURL(au.src); au = null; } now = ''; };
  const open = () => { const X = window.__AX, L = X.L, S = X.S, ar = () => S.lang === 'ar' || S.lang === 'ur';
    const time = s => X.num(Math.floor(s / 60)) + ':' + (s % 60 < 10 ? X.num(0) : '') + X.num(s % 60), size = b => (b < 1e6 ? X.num(Math.round(b / 1024)) + ' ' + L('ك.ب', 'KB') : X.num((b / 1048576).toFixed(1)) + ' ' + L('م.ب', 'MB'));
    const nm = r => ar() ? 'الشيخ ' + r[1] : 'Sheikh ' + r[2];
    const row = r => { const on = (r[3] ? S.adhanFajr && S.adhanFajrId : S.adhanId) === r[0]; return `<div class="set-row" data-aer="${r[0]}" style="gap:8px"><button type="button" class="ib" data-aeplay="${r[0]}" aria-label="${L('استمع', 'Listen')} · ${X.esc(nm(r))}" style="flex:none">${now === r[0] ? '■' : X.ic('play', 18)}</button><span class="grow"><b>${X.esc(nm(r))}</b><span class="note" style="display:block">${time(r[4])} · ${size(r[5])}</span></span><button type="button" class="chip${on ? ' on' : ''}" data-aeuse="${r[0]}" aria-pressed="${on}" style="min-height:44px">${on ? '✓ ' + L('مختار', 'Chosen') : L('اختر', 'Choose')}</button></div>`; };
    const body = () => `<div class="eyebrow" style="margin:4px 0 2px">${L('للظهر والعصر والمغرب والعشاء', 'For Dhuhr, Asr, Maghrib and Isha')}</div>${LIST.filter(r => !r[3]).map(row).join('')}<div class="eyebrow" style="margin:16px 0 2px">${L('لصلاة الفجر', 'For Fajr')}</div>${LIST.filter(r => r[3]).map(row).join('')}
      <p class="note" style="margin-top:12px">${L('يُحفظ ما تختاره على جهازك ويعمل دون اتصال. التسجيلات من مجموعة عامة على', 'What you choose is kept on your device and works offline. The recordings come from a public collection on')} <a href="${SRC}" target="_blank" rel="noopener">GitHub · Kiwifu/adhan-mp3</a>. ${L('لم تُؤكَّد حقوق النشر بعد.', 'Publishing rights are not confirmed yet.')}</p>`;
    const w = X.sheet(L('أذان مشاهير مصر', 'Famous Egyptian adhans'), `<div data-ae>${body()}</div>`, hush), draw = () => { const d = w.querySelector('[data-ae]'); if (d) d.innerHTML = body(); };
    const fail = e => X.toast(e && e.message === 'sum' ? L('الملف لا يطابق النسخة المعتمدة، فلم يُحفظ.', 'The file does not match the approved copy, so it was not kept.') : L('تعذّر التنزيل. تحقق من الاتصال ثم أعد المحاولة.', 'Could not download. Check the connection and try again.'));
    w.addEventListener('click', async e => { const p = e.target.closest('[data-aeplay]'), u = e.target.closest('[data-aeuse]'); if (!p && !u) return; const r = LIST.find(x => x[0] === (p ? p.dataset.aeplay : u.dataset.aeuse)); if (!r) return;
      if (p) { if (now === r[0]) { hush(); return draw(); } hush(); const a = au = new Audio(); now = r[0]; p.textContent = '…'; try { const f = await load(r); if (au !== a) return; a.src = URL.createObjectURL(f); a.volume = r[6]; a.onended = () => { if (au === a) { hush(); draw(); } }; await a.play(); draw(); } catch (x) { if (au === a) { hush(); draw(); fail(x); } } return; }
      u.disabled = true; u.textContent = L('جارٍ الحفظ…', 'Saving…');
      try { await X.kv(r[3] ? 'adhan-fajr' : 'adhan', await load(r)); if (r[3]) { S.adhanFajr = true; S.adhanFajrId = r[0]; S.adhanFajrName = nm(r); S.adhanFajrLv = r[6]; } else { S.adhanId = r[0]; S.adhanName = nm(r); S.adhanLv = r[6]; } S.adhan = true; X.save(); try { X.scheduleAlerts(); } catch (x) {} X.toast(L('اختير أذان ', 'Adhan chosen: ') + nm(r)); draw(); const y = document.querySelector('#app').scrollTop; X.render(); document.querySelector('#app').scrollTop = y; if (!Object.values(S.alerts || {}).some(Boolean)) X.toast(L('فعّل تنبيه الصلوات ليعمل الأذان.', 'Turn on prayer alerts so the adhan can play.')); } catch (x) { draw(); fail(x); } }); };
  window.ATHAR_ADHANS = { LIST, open, BASE };
})();
