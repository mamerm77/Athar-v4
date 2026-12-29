/* 3.66: understands a place in the Qur'an as people say it. Pure functions, no network, nothing stored.
   number words and ordinals (Arabic, Egyptian and Gulf speech, English), "the second page of Surah An-Nisa",
   "ayah one hundred and twenty five", first / last / middle, juz, hizb, and surah names heard with a slip. */
(() => { 'use strict';
const west = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const nz = s => west(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[’‘'`ʿʾ]/g, '').replace(/(\d+)(st|nd|rd|th)\b/g, '$1').replace(/[^\p{L}\p{N}:]+/gu, ' ').trim();
const M = new Map(), put = (v, s) => s.split(' ').forEach(w => M.set(w, v));
put(1, 'واحد واحده وحده اول اولي حادي حاديه one first'); put(2, 'اثنين اثنان اثنتين اتنين تنين ثاني ثانيه تاني تانيه اثنا اثني اثنتا two second'); put(3, 'ثلاثه ثلاث تلاته تلات ثالث ثالثه تالت تالته three third'); put(4, 'اربعه اربع رابع رابعه four fourth'); put(5, 'خمسه خمس خامس خامسه five fifth'); put(6, 'سته ست سادس سادسه ساته six sixth'); put(7, 'سبعه سبع سابع سابعه seven seventh'); put(8, 'ثمانيه ثماني ثمان تمانيه تمن تمنيه ثامن ثامنه تامن تامنه eight eighth'); put(9, 'تسعه تسع تاسع تاسعه nine ninth'); put(10, 'عشره عشر عاشر عاشره ten tenth');
put(11, 'احدعشر احداشر حداشر eleven eleventh'); put(12, 'اثناعشر اتناشر اطناشر اثنعشر twelve twelfth'); put(13, 'تلتاشر تلاتاشر ثلاثتعشر ثلطعش thirteen thirteenth'); put(14, 'اربعتاشر اربعتعشر fourteen fourteenth'); put(15, 'خمستاشر خمسطعش خمستعشر fifteen fifteenth'); put(16, 'ستاشر سطعش ستعشر sixteen sixteenth'); put(17, 'سبعتاشر سبعطعش سبعتعشر seventeen seventeenth'); put(18, 'تمنتاشر تمانتاشر ثمنطعش ثمنتعشر eighteen eighteenth'); put(19, 'تسعتاشر تسعطعش تسعتعشر nineteen nineteenth');
put(20, 'عشرين عشرون twenty twentieth'); put(30, 'ثلاثين ثلاثون تلاتين thirty thirtieth'); put(40, 'اربعين اربعون forty fortieth'); put(50, 'خمسين خمسون fifty fiftieth'); put(60, 'ستين ستون sixty sixtieth'); put(70, 'سبعين سبعون seventy seventieth'); put(80, 'ثمانين ثمانون تمانين eighty eightieth'); put(90, 'تسعين تسعون ninety ninetieth');
put(100, 'ميه مايه مئه مييه hundred hundredth'); put(200, 'ميتين مايتين مئتين ميتان مايتان'); put(300, 'ثلاثمايه ثلاثميه تلتميه تلاتميه ثلاثمييه'); put(400, 'اربعمايه اربعميه ربعميه اربعمييه'); put(500, 'خمسمايه خمسميه خمسمييه'); put(600, 'ستمايه ستميه ستمييه');
const word = w => { if (/^\d{1,3}$/.test(w)) return +w; for (const x of [w, w.replace(/^و(?=.{2})/, ''), w.replace(/^(وال|بال|فال|ال|لل)(?=.{2})/, '')]) if (M.has(x)) return M.get(x); return 0; };
/* a number starting at token i: [value, tokens used] */
const numAt = (T, i) => { let v = 0, k = i, last = 1e4, un = 0; if (/^\d{1,3}$/.test(T[i] || '')) return [+T[i], 1];
  while (k < T.length) { if (/^(و|and)$/.test(T[k]) && v && word(T[k + 1] || '')) { k++; continue; } const x = word(T[k]); if (!x || /^\d/.test(T[k])) break;
    if (x === 100 && v && v < 10) { v = 100 * v; last = 100; un = 0; k++; continue; }
    /* خامس عشر, الثانية عشرة */ if (x === 10 && un && un < 10) { v += 10; un = 0; last = 10; k++; continue; }
    /* خمسة وعشرين: the unit comes first in Arabic */ if (x >= 20 && x < 100 && un && un < 10 && /^و/.test(T[k])) { v += x; un = 0; last = 1; k++; continue; }
    if (v && !(x < last && (last >= 100 || (last >= 20 && x < 10 && /[a-z]/.test(T[k]))))) break;
    v += x; last = x >= 100 ? 100 : x >= 20 ? x : 1; un = x < 10 ? x : 0; k++; }
  return v ? [v, k - i] : null; };
const KEY = { page: /^(ال|لل|ل|ب|بال|و)?(صفحه|صفحات|صحفه)$|^pages?$/, ayah: /^(ال|لل|ل|ب|بال|و)?(ايه|ايات|ءايه|اي)$|^(ayah?s?|ayat|verses?)$/, juz: /^(ال|لل|ل|ب|بال)?(جزء|جزو|جزي|جز)$|^(juz|juzz|para)$/, hizb: /^(ال|لل|ل|ب|بال)?حزب$|^hizb$/ };
const FIRST = /^(ال|ل|لل)?(اول|اولي|بدايه)$|^(first|beginning|start)$/, LAST = /^(ال|ل|لل)?(اخر|اخير|اخيره|نهايه|ختام)$|^(last|final|end)$/, MID = /^(ال|ل|لل)?(نص|نصف|منتصف|وسط)$|^(middle|half|halfway)$/, FILL = /^(رقم|الرقم|رقمها|نمره|number|no|the|of|من|في)$/;
/* what the phrase says about each unit: a number, 'first', 'last' or 'mid' */
const parse = q => { const T = nz(q).split(' ').filter(Boolean), out = {}; T.forEach((w, i) => { for (const k in KEY) { if (!KEY[k].test(w) || out[k] !== undefined) continue; if (k === 'ayah' && /^(ال)?اي$/.test(w)) continue;
    let j = i + 1; while (j < T.length && /^(رقم|الرقم|رقمها|نمره|number|no)$/.test(T[j])) j++;
    const a = T[j] || '', b = T[i - 1] || '';
    /* after the word */ if (LAST.test(a)) { out[k] = 'last'; continue; } if (FIRST.test(a) && !/^(من|في|of)$/.test(a) && !/^(عشر|عشره)$/.test(T[j + 1] || '')) { out[k] = 'first'; continue; }
    const n = numAt(T, j); if (n && !(k !== 'juz' && /^(سوره|surah|surat|sura)$/.test(T[j - 1] || ''))) { out[k] = n[0]; continue; }
    /* before it: "second page", "آخر آية", "خامس آية" */ if (LAST.test(b)) out[k] = 'last'; else if (FIRST.test(b)) out[k] = 'first'; else { for (let s = Math.max(0, i - 6); s < i; s++) { const m = numAt(T, s); if (m && s + m[1] === i) { out[k] = m[0]; break; } } } } });
  T.forEach((w, i) => { if (/^(ال|لل|ل|ب)?سوره$|^(surah|surat|sura)$/.test(w)) { const b = T[i - 1] || '', c = T[i - 2] || '', x = /^(of|the|من|في)$/.test(b) ? c : b; if (MID.test(x)) out.surah = 'mid'; else if (LAST.test(x)) out.surah = 'last'; else if (FIRST.test(x) && !/^(ال)?(اول|اولي|first)$/.test(x)) out.surah = 'first'; } }); return out; };
/* names said or heard with a slip: one letter, or two in a long name, and only when a single surah is that close */
const dist = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
const near = (q, D) => { const m = nz(q).match(/(?:^| )(?:ال|لل|ل|ب|و|بال)?سور[هت] (.+)$|(?:^| )(?:surah|surat|sura|soorah) (.+)$/); if (!m) return 0; const sq = x => nz(x).replace(/^(al|an|ar|as|at|az|ad|ash|adh) /, '').replace(/^ال/, '').replace(/ /g, ''), W = (m[1] || m[2]).split(' '); let best = [], bd = 9;
  for (let k = 1; k <= Math.min(3, W.length); k++) { const g = sq(W.slice(0, k).join(' ')); if (g.length < 3) continue; D.forEach((d, i) => { for (const nm of [d[0], d[1]]) { const s = sq(nm), e = dist(g, s), lim = s.length >= 7 ? 2 : s.length >= 4 ? 1 : 0; if (e <= lim) { if (e < bd) { bd = e; best = [i + 1]; } else if (e === bd && !best.includes(i + 1)) best.push(i + 1); } } }); } return best.length === 1 ? best[0] : 0; };
window.ATHAR_REF = { parse, near, numAt, nz }; })();
