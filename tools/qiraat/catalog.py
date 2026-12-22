#!/usr/bin/env python3
"""Writes tools/qiraat/catalog.json: every book ATHAR's qira'at library knows about.
status 'saved' = a copy ships with ATHAR (and is kept on the server); 'listed' = we point to where it lives and do not copy it.
Scholarly content is a draft awaiting review by a qualified scholar."""
import json, os
OI = 'OpenITI corpus (CC BY-NC-SA 4.0; the original work is public domain)'
OIURL = 'https://github.com/OpenITI/{rep}/blob/master/data/{auth}/{auth}.{book}/{uri}'
def oi(rep, uri):
    base = uri.split('-ara')[0]; auth, book, _ = base.split('.', 2)
    return OIURL.format(rep=rep, auth=auth, book=book, uri=uri)
B = []
def add(id, ar, en, aar, aen, died, subj, lvl, uri=None, rep=None, matn=False, book=True, note='', status=None, where='', lic=''):
    B.append(dict(id=id, ar=ar, en=en, author_ar=aar, author_en=aen, died=died, subject=subj, level=lvl, uri=uri, matn=matn, book=book,
                  status=status or ('saved' if uri else 'listed'), where=where or (oi(rep, uri) if uri else ''), licence=lic or (OI if uri else ''), note=note))
# ── mutoon (poems) ──
add('shatibiyya', 'حرز الأماني ووجه التهاني (الشاطبية)', 'Hirz al-Amani (ash-Shatibiyyah)', 'القاسم بن فيرّه الشاطبي', 'al-Qasim ibn Firruh ash-Shatibi', 590, 'qiraat', 2,
    matn=True, book=False, status='saved', where='https://github.com/me7me7/shatibiya', lic='The poem is public domain; this vowelled transcription is from me7me7/shatibiya, which states no licence')
add('hirz', 'حرز الأماني (نسخة الشاملة)', 'Hirz al-Amani (Shamela text)', 'القاسم بن فيرّه الشاطبي', 'al-Qasim ibn Firruh ash-Shatibi', 590, 'qiraat', 2, '0590IbnFirruhShatibi.HirzAmani.Shamela0007754-ara1', '0600AH')
add('durra', 'الدرة المضية في القراءات الثلاث المتممة للعشر', 'ad-Durrah al-Mudiyyah', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'qiraat', 3, '0833IbnJazari.DurraMudiyya.Shamela0007749-ara1', '0850AH', matn=True, book=False)
add('tayyiba', 'طيبة النشر في القراءات العشر', 'Tayyibat an-Nashr', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'qiraat', 4, '0833IbnJazari.MatnTayyibatNashr.Shamela0007795-ara1', '0850AH', matn=True, book=False)
add('jazariyya', 'المقدمة فيما على قارئه أن يعلمه (الجزرية)', 'al-Muqaddimah al-Jazariyyah', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'tajweed', 1, '0833IbnJazari.ManzumaJazariyya.Shamela0012093-ara1', '0850AH', matn=True, book=False)
add('tuhfa', 'تحفة الأطفال والغلمان في تجويد القرآن', 'Tuhfat al-Atfal', 'سليمان الجمزوري', 'Sulayman al-Jamzuri', 1208, 'tajweed', 1, '1208SulaymanJamzuriAffandi.TuhfatAtfal.Shamela0009632-ara1', '1225AH', matn=True,
    note='This edition carries the short notes of ʿAli Muhammad ad-Dabbaʿ (d. 1380 AH).')
# ── books ──
for id, ar, en, aar, aen, died, subj, lvl, uri, rep in [
 ('sabca', 'السبعة في القراءات', 'Kitab as-Sabʿah fi al-Qiraʾat', 'ابن مجاهد', 'Ibn Mujahid', 324, 'qiraat', 2, '0324IbnMujahid.SabcaFiQiraat.Shamela0005530-ara1', '0325AH'),
 ('idahwaqf', 'إيضاح الوقف والابتداء', 'Idah al-Waqf wa al-Ibtidaʾ', 'أبو بكر ابن الأنباري', 'Abu Bakr ibn al-Anbari', 328, 'waqf', 5, '0328AbuBakrIbnAnbari.IdahWaqfWaIbtida.Sham19Y0014255-ara1', '0350AH'),
 ('macani', 'معاني القراءات', 'Maʿani al-Qiraʾat', 'أبو منصور الأزهري', 'Abu Mansur al-Azhari', 370, 'tawjih', 5, '0370AbuMansurAzhari.MacaniQiraat.Shamela0008229-ara1', '0375AH'),
 ('hujjakh', 'الحجة في القراءات السبع', 'al-Hujjah fi al-Qiraʾat as-Sabʿ', 'ابن خالويه', 'Ibn Khalawayh', 370, 'tawjih', 5, '0370IbnAhmadIbnKhalawayh.HujjaFiQiraatSabca.Shamela0026140-ara1', '0375AH'),
 ('hujjafa', 'الحجة للقراء السبعة', 'al-Hujjah lil-Qurraʾ as-Sabʿah', 'أبو علي الفارسي', 'Abu ʿAli al-Farisi', 377, 'tawjih', 5, '0377IbnAhmadFarisi.HujjaLiQurraSabca.Shamela0035101-ara1', '0400AH'),
 ('mabsut', 'المبسوط في القراءات العشر', 'al-Mabsut fi al-Qiraʾat al-ʿAshr', 'ابن مهران الأصبهاني', 'Ibn Mihran al-Asbahani', 381, 'qiraat', 4, '0381IbnHusaynNaysaburi.MabsutFiQiraatCashar.Shamela0036104-ara1', '0400AH'),
 ('hujjaz', 'حجة القراءات', 'Hujjat al-Qiraʾat', 'أبو زرعة ابن زنجلة', 'Abu Zurʿah ibn Zanjalah', 403, 'tawjih', 5, '0403IbnZanjala.HujjatQiraat.Shamela0005531-ara1', '0425AH'),
 ('ibana', 'الإبانة عن معاني القراءات', 'al-Ibanah ʿan Maʿani al-Qiraʾat', 'مكي بن أبي طالب القيسي', 'Makki ibn Abi Talib', 437, 'qiraat', 5, '0437MakkiIbnHammushQaysi.Ibana.Shamela0008676-ara1', '0450AH'),
 ('taysir', 'التيسير في القراءات السبع', 'at-Taysir fi al-Qiraʾat as-Sabʿ', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'qiraat', 2, '0444AbuCamrDani.TaysirFiQiraatSabc.Shamela0005527-ara1', '0450AH'),
 ('jamicbayan', 'جامع البيان في القراءات السبع', 'Jamiʿ al-Bayan fi al-Qiraʾat as-Sabʿ', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'qiraat', 4, '0444AbuCamrDani.JamicBayanFiQiraatSabc.Shamela0037649-ara1', '0450AH'),
 ('muqnic', 'المقنع في رسم مصاحف الأمصار', 'al-Muqniʿ fi Rasm Masahif al-Amsar', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'rasm', 5, '0444AbuCamrDani.MuqnicFiRasmMasahif.Shamela0010918-ara1', '0450AH'),
 ('muktafi', 'المكتفى في الوقف والابتدا', 'al-Muktafa fi al-Waqf wa al-Ibtida', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'waqf', 5, '0444AbuCamrDani.MuktafiFiWaqf.Shamela0026461-ara1', '0450AH'),
 ('bayanadd', 'البيان في عد آي القرآن', 'al-Bayan fi ʿAdd Ay al-Qurʾan', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'adad', 5, '0444AbuCamrDani.BayanFiCaddAyyQuran.Shamela0005542-ara1', '0450AH'),
 ('ahruf', 'الأحرف السبعة للقرآن', 'al-Ahruf as-Sabʿah', 'أبو عمرو الداني', 'Abu ʿAmr ad-Dani', 444, 'qiraat', 1, '0444AbuCamrDani.AhrufSabca.Shamela0005526-ara1', '0450AH'),
 ('cunwan', 'العنوان في القراءات السبع', 'al-ʿUnwan fi al-Qiraʾat as-Sabʿ', 'أبو طاهر إسماعيل بن خلف', 'Abu Tahir Ismaʿil ibn Khalaf', 455, 'qiraat', 2, '0455IbnKhalafSaraqusti.CunwanFiQiraatSabca.Shamela0012228-ara1', '0475AH'),
 ('kamil', 'الكامل في القراءات والأربعين الزائدة عليها', 'al-Kamil fi al-Qiraʾat', 'أبو القاسم الهذلي', 'Abu al-Qasim al-Hudhali', 465, 'qiraat', 4, '0465IbnCaliMaghribi.KamilFiQiraat.Shamela0036957-ara1', '0475AH'),
 ('idahand', 'الإيضاح في القراءات العشر', 'al-Idah fi al-Qiraʾat al-ʿAshr', 'أحمد بن أبي عمر الأندرابي', 'Ahmad al-Andarabi', 500, 'qiraat', 4, '0500AhmadAndarabi.IdahFiQiraat.ShamAY0036795-ara1', '0500AH'),
 ('iqnac', 'الإقناع في القراءات السبع', 'al-Iqnaʿ fi al-Qiraʾat as-Sabʿ', 'ابن الباذش', 'Ibn al-Badhish', 540, 'qiraat', 4, '0540IbnBadhish.IqnacFiQiraat.Shamela0010017-ara1', '0550AH'),
 ('jamal', 'جمال القراء وكمال الإقراء', 'Jamal al-Qurraʾ wa Kamal al-Iqraʾ', 'علم الدين السخاوي', 'ʿAlam ad-Din as-Sakhawi', 643, 'adab', 5, '0643CaliSakhawi.JamalQurra.Shamela0010460-ara1', '0650AH'),
 ('ibraz', 'إبراز المعاني من حرز الأماني', 'Ibraz al-Maʿani min Hirz al-Amani', 'أبو شامة المقدسي', 'Abu Shamah al-Maqdisi', 665, 'qiraat', 2, '0665AbuShama.IbrazMacani.Shamela0005486-ara1', '0675AH'),
 ('kanz', 'الكنز في القراءات العشر', 'al-Kanz fi al-Qiraʾat al-ʿAshr', 'عبد الله بن عبد المؤمن الواسطي', 'ʿAbd Allah al-Wasiti', 741, 'qiraat', 4, '0741CabdAllahWasiti.KanzFiQiraatCashr.Shamela0029864-ara1', '0750AH'),
 ('macrifa', 'معرفة القراء الكبار على الطبقات والأعصار', 'Maʿrifat al-Qurraʾ al-Kibar', 'شمس الدين الذهبي', 'adh-Dhahabi', 748, 'tabaqat', 5, '0748Dhahabi.MacrifaQurraKibar.Shamela0008349-ara2', '0750AH'),
 ('tabaqatsallar', 'طبقات القراء السبعة', 'Tabaqat al-Qurraʾ as-Sabʿah', 'ابن السلار', 'Ibn as-Sallar', 782, 'tabaqat', 5, '0782IbnSallar.TabaqatQurra.Shamela0030067-ara1.completed', '0800AH'),
 ('siraj', 'سراج القارئ المبتدي وتذكار المقرئ المنتهي', 'Siraj al-Qariʾ al-Mubtadi', 'ابن القاصح', 'Ibn al-Qasih', 801, 'qiraat', 2, '0801IbnCuthmanIbnQasihBaghdadiCudhri.SirajQari.Shamela0095577-ara1', '0825AH'),
 ('nashr', 'النشر في القراءات العشر', 'an-Nashr fi al-Qiraʾat al-ʿAshr', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'qiraat', 4, '0833IbnJazari.Nashr.Shamela0022642-ara1', '0850AH'),
 ('ghaya', 'غاية النهاية في طبقات القراء', 'Ghayat an-Nihayah fi Tabaqat al-Qurraʾ', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'tabaqat', 5, '0833IbnJazari.GhayatNihaya.Shamela0012040-ara1.completed', '0850AH'),
 ('munjid', 'منجد المقرئين ومرشد الطالبين', 'Munjid al-Muqriʾin', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'adab', 1, '0833IbnJazari.MunjidMuqriyyin.Shamela0008677-ara1', '0850AH'),
 ('tahbir', 'تحبير التيسير في القراءات العشر', 'Tahbir at-Taysir', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'qiraat', 3, '0833IbnJazari.TahbirTaysir.Shamela0005556-ara1', '0850AH'),
 ('tamhid', 'التمهيد في علم التجويد', 'at-Tamhid fi ʿIlm at-Tajwid', 'محمد بن محمد ابن الجزري', 'Ibn al-Jazari', 833, 'tajweed', 1, '0833IbnJazari.TamhidFiCulumTajwid.Shamela0008194-ara1', '0850AH'),
 ('sharhtayyiba', 'شرح طيبة النشر في القراءات العشر', 'Sharh Tayyibat an-Nashr', 'محب الدين النويري', 'Muhibb ad-Din an-Nuwayri', 857, 'qiraat', 4, '0857MuhibbDinNuwayri.SharhTayyibatNashr.Shamela0038740-ara1', '0875AH'),
 ('ithaf', 'إتحاف فضلاء البشر في القراءات الأربعة عشر', 'Ithaf Fudalaʾ al-Bashar', 'أحمد بن محمد البنا الدمياطي', 'Ahmad al-Banna ad-Dimyati', 1117, 'qiraat', 4, '1117IbnMuhammadSharafDinDimyatti.IthafFudalaBashar.Shamela0010010-ara1', '1125AH'),
 ('ghayth', 'غيث النفع في القراءات السبع', 'Ghayth an-Nafʿ fi al-Qiraʾat as-Sabʿ', 'علي النوري الصفاقسي', 'ʿAli an-Nuri as-Safaqisi', 1118, 'qiraat', 2, '1118IbnMuhammadNuriSafaqsi.GhaythNafc.Shamela0027083-ara1', '1125AH'),
]:
    add(id, ar, en, aar, aen, died, subj, lvl, uri, rep)
# ── listed only: in the Ten Qira'at Jami' app's library, or modern works still under copyright ──
LISTED = 'Under copyright or no open copy found: listed only, not copied'
for id, ar, en, aar, aen, died, subj, lvl, note in [
 ('futuh', 'الفتوحات البهرية', 'al-Futuhat al-Bahriyyah', '', '', 0, 'qiraat', 3, 'In the Ten Qiraʾat Jamiʿ app’s library. We did not find an open copy or confirm its author.'),
 ('nahhas', 'منظومة النحاس', 'Manzumat an-Nahhas', '', '', 0, 'qiraat', 3, 'In the Ten Qiraʾat Jamiʿ app’s library. We did not find an open copy or confirm its author.'),
 ('fathaqfal', 'فتح الأقفال بشرح تحفة الأطفال', 'Fath al-Aqfal (commentary on Tuhfat al-Atfal)', 'سليمان الجمزوري', 'Sulayman al-Jamzuri', 1208, 'tajweed', 1, 'In the Ten Qiraʾat Jamiʿ app’s library. The work is old enough to be public domain, but we found no open digital copy yet.'),
 ('durarqalun', 'الدرر المهذبة لقالون', 'ad-Durar al-Muhadhdhabah (Qalun)', '', '', 0, 'qiraat', 3, 'In the Ten Qiraʾat Jamiʿ app’s library. We did not find an open copy.'),
 ('jamicmutun', 'الجامع في متون التجويد', 'al-Jamiʿ fi Mutun at-Tajwid', '', '', 0, 'tajweed', 1, 'In the Ten Qiraʾat Jamiʿ app’s library. ATHAR’s Mutoon shelf covers the same poems.'),
 ('wurud', 'الورود الزاهرة لأصحاب الصلة', 'al-Wurud az-Zahirah li-Ashab as-Silah', '', '', 0, 'qiraat', 3, 'In the Ten Qiraʾat Jamiʿ app’s library. We did not find an open copy.'),
 ('wafi', 'الوافي في شرح الشاطبية', 'al-Wafi fi Sharh ash-Shatibiyyah', 'عبد الفتاح القاضي', 'ʿAbd al-Fattah al-Qadi', 1403, 'qiraat', 2, 'Modern work, under copyright. Printed by Maktabat as-Sawadi and others.'),
 ('budur', 'البدور الزاهرة في القراءات العشر المتواترة', 'al-Budur az-Zahirah', 'عبد الفتاح القاضي', 'ʿAbd al-Fattah al-Qadi', 1403, 'qiraat', 3, 'Modern work, under copyright.'),
 ('idahdurra', 'الإيضاح لمتن الدرة', 'al-Idah li-Matn ad-Durrah', 'عبد الفتاح القاضي', 'ʿAbd al-Fattah al-Qadi', 1403, 'qiraat', 3, 'Modern work, under copyright.'),
 ('muhadhdhab', 'المهذب في القراءات العشر وتوجيهها', 'al-Muhadhdhab fi al-Qiraʾat al-ʿAshr', 'محمد سالم محيسن', 'Muhammad Salim Muhaysin', 1422, 'qiraat', 3, 'Modern work, under copyright.'),
 ('irshad', 'إرشاد المريد إلى مقصود القصيد', 'Irshad al-Murid', 'علي محمد الضباع', 'ʿAli Muhammad ad-Dabbaʿ', 1380, 'qiraat', 2, 'We did not find an open copy whose status we could confirm.'),
 ('hidaya', 'هداية القاري إلى تجويد كلام الباري', 'Hidayat al-Qari', 'عبد الفتاح المرصفي', 'ʿAbd al-Fattah al-Mursafi', 1409, 'tajweed', 1, 'Modern work, under copyright.'),
 ('mucjam', 'معجم القراءات', 'Muʿjam al-Qiraʾat', 'عبد اللطيف الخطيب', 'ʿAbd al-Latif al-Khatib', 0, 'qiraat', 4, 'Modern work, under copyright.'),
]:
    add(id, ar, en, aar, aen, died, subj, lvl, book=False, note=note, lic=LISTED, where='')
json.dump(dict(books=B), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'catalog.json'), 'w'), ensure_ascii=False, indent=1)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'web', 'qiraat', 'catalog.json')
json.dump(dict(books=[{k: b[k] for k in ('id','ar','en','author_ar','author_en','died','subject','level','matn','book','status','where','licence','note')} for b in B]), open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(B), 'books', sum(1 for b in B if b['status'] == 'saved'), 'saved')
