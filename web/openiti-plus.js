/* ATHAR OpenITI library (local 3.53): ALL 8,792 primary Arabic OpenITI books available in-app
   (CC BY-NC-SA 4.0), 60 featured core books first. Catalogue (openiti-catalogue.json, on-demand,
   not precached) + source shown per book; a book downloads ONLY when the user taps Download
   (never on open/read/search), max 60 downloads per user per day (device-local counter until
   accounts), into Cache Storage 'athar-openiti-downloads-v1'. Shamela/Turath bulk beyond OpenITI
   stays permission-gated; no IslamBook/Shamela-dump content. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, num, title, SCREENS, go } = X;
const CAT = [["0256Bukhari.Sahih","صحيح البخاري","Sahih al-Bukhari","الإمام البخاري","al-Bukhari","hadith",256,"0275AH","data/0256Bukhari/0256Bukhari.Sahih/0256Bukhari.Sahih.JK000110-ara1.completed",5524762,"JK000110-ara1.completed"],["0256Bukhari.AdabMufrad","الأدب المفرد","Al-Adab al-Mufrad","الإمام البخاري","al-Bukhari","hadith",256,"0275AH","data/0256Bukhari/0256Bukhari.AdabMufrad/0256Bukhari.AdabMufrad.Shamela0009647-ara1",721377,"Shamela0009647-ara1"],["0261Muslim.Sahih","صحيح مسلم","Sahih Muslim","الإمام مسلم","Muslim","hadith",261,"0275AH","data/0261Muslim/0261Muslim.Sahih/0261Muslim.Sahih.JK000109-ara1",4560879,"JK000109-ara1"],["0275AbuDawudSijistani.Sunan","سنن أبي داود","Sunan Abi Dawud","أبو داود السجستاني","Abu Dawud","hadith",275,"0275AH","data/0275AbuDawudSijistani/0275AbuDawudSijistani.Sunan/0275AbuDawudSijistani.Sunan.Shamela0001726-ara1",3398133,"Shamela0001726-ara1"],["0279Tirmidhi.Sunan","سنن الترمذي","Sunan al-Tirmidhi","الإمام الترمذي","al-Tirmidhi","hadith",279,"0300AH","data/0279Tirmidhi/0279Tirmidhi.Sunan/0279Tirmidhi.Sunan.JK000140-ara1.completed",3482486,"JK000140-ara1.completed"],["0279Tirmidhi.ShamailMuhammadiyya","الشمائل المحمدية","Al-Shama'il al-Muhammadiyya","الإمام الترمذي","al-Tirmidhi","seerah",279,"0300AH","data/0279Tirmidhi/0279Tirmidhi.ShamailMuhammadiyya/0279Tirmidhi.ShamailMuhammadiyya.IAC00116-ara1",242227,"IAC00116-ara1"],["0303Nasai.SunanSughra","سنن النسائي الصغرى","Sunan al-Nasa'i (al-Sughra)","الإمام النسائي","al-Nasa'i","hadith",303,"0325AH","data/0303Nasai/0303Nasai.SunanSughra/0303Nasai.SunanSughra.Shamela0000829-ara1",3460338,"Shamela0000829-ara1"],["0273IbnMaja.Sunan","سنن ابن ماجه","Sunan Ibn Majah","ابن ماجه","Ibn Majah","hadith",273,"0275AH","data/0273IbnMaja/0273IbnMaja.Sunan/0273IbnMaja.Sunan.ShamAY0033959-ara1",2525013,"ShamAY0033959-ara1"],["0179MalikIbnAnas.Muwatta","موطأ مالك","Muwatta Malik","الإمام مالك","Malik ibn Anas","hadith",179,"0200AH","data/0179MalikIbnAnas/0179MalikIbnAnas.Muwatta/0179MalikIbnAnas.Muwatta.ShamAY0033923-ara1",819649,"ShamAY0033923-ara1"],["0241IbnHanbal.Musnad","مسند أحمد","Musnad Ahmad","الإمام أحمد بن حنبل","Ahmad ibn Hanbal","hadith",241,"0250AH","data/0241IbnHanbal/0241IbnHanbal.Musnad/0241IbnHanbal.Musnad.Shamela0025794-ara1.mARkdown",15695392,"Shamela0025794-ara1.mARkdown"],["0255CabdAllahDarimi.Sunan","سنن الدارمي","Sunan al-Darimi","الإمام الدارمي","al-Darimi","hadith",255,"0275AH","data/0255CabdAllahDarimi/0255CabdAllahDarimi.Sunan/0255CabdAllahDarimi.Sunan.JK000842-ara1",1574728,"JK000842-ara1"],["0458Bayhaqi.SunanKubra","السنن الكبرى للبيهقي","Al-Sunan al-Kubra","الإمام البيهقي","al-Bayhaqi","hadith",458,"0475AH","data/0458Bayhaqi/0458Bayhaqi.SunanKubra/0458Bayhaqi.SunanKubra.ShamAY0033909-ara1",19499602,"ShamAY0033909-ara1"],["0385Daraqutni.Sunan","سنن الدارقطني","Sunan al-Daraqutni","الإمام الدارقطني","al-Daraqutni","hadith",385,"0400AH","data/0385Daraqutni/0385Daraqutni.Sunan/0385Daraqutni.Sunan.ShamAY0033927-ara1",2698243,"ShamAY0033927-ara1"],["0676Nawawi.RiyadSalihin","رياض الصالحين","Riyad al-Salihin","الإمام النووي","al-Nawawi","hadith",676,"0700AH","data/0676Nawawi/0676Nawawi.RiyadSalihin/0676Nawawi.RiyadSalihin.Shamela0012014-ara1.mARkdown",1198023,"Shamela0012014-ara1.mARkdown"],["0676Nawawi.ArbacunaNawawiyya","الأربعون النووية","Al-Arba'in al-Nawawiyya","الإمام النووي","al-Nawawi","hadith",676,"0700AH","data/0676Nawawi/0676Nawawi.ArbacunaNawawiyya/0676Nawawi.ArbacunaNawawiyya.Shamela0012836-ara1.mARkdown",36708,"Shamela0012836-ara1.mARkdown"],["0676Nawawi.Adhkar","الأذكار للنووي","Al-Adhkar","الإمام النووي","al-Nawawi","adhkar",676,"0700AH","data/0676Nawawi/0676Nawawi.Adhkar/0676Nawawi.Adhkar.Shamela0001956-ara1",1122330,"Shamela0001956-ara1"],["0852IbnHajarCasqalani.BulughMaram","بلوغ المرام","Bulugh al-Maram","ابن حجر العسقلاني","Ibn Hajar al-Asqalani","hadith",852,"0875AH","data/0852IbnHajarCasqalani/0852IbnHajarCasqalani.BulughMaram/0852IbnHajarCasqalani.BulughMaram.Shamela0009111-ara1",558348,"Shamela0009111-ara1"],["0510IbnMascudBaghawi.MasabihSunna","مصابيح السنة","Masabih al-Sunna","الإمام البغوي","al-Baghawi","hadith",510,"0525AH","data/0510IbnMascudBaghawi/0510IbnMascudBaghawi.MasabihSunna/0510IbnMascudBaghawi.MasabihSunna.Sham19Y0014119-ara1",1884845,"Sham19Y0014119-ara1"],["0310Tabari.JamicBayan","تفسير الطبري","Tafsir al-Tabari","ابن جرير الطبري","al-Tabari","tafsir",310,"0325AH","data/0310Tabari/0310Tabari.JamicBayan/0310Tabari.JamicBayan.Shamela0000043-ara1",28078622,"Shamela0000043-ara1"],["0774IbnKathir.TafsirQuran","تفسير ابن كثير","Tafsir Ibn Kathir","ابن كثير","Ibn Kathir","tafsir",774,"0775AH","data/0774IbnKathir/0774IbnKathir.TafsirQuran/0774IbnKathir.TafsirQuran.Shamela0008473-ara1.mARkdown",15422327,"Shamela0008473-ara1.mARkdown"],["0671AbuCabdAllahQurtubi.JamicLiAhkamQuran","تفسير القرطبي","Tafsir al-Qurtubi","الإمام القرطبي","al-Qurtubi","tafsir",671,"0675AH","data/0671AbuCabdAllahQurtubi/0671AbuCabdAllahQurtubi.JamicLiAhkamQuran/0671AbuCabdAllahQurtubi.JamicLiAhkamQuran.JK000160-ara1",19352765,"JK000160-ara1"],["0685NasirDinBaydawi.AnwarTanzil","تفسير البيضاوي","Tafsir al-Baydawi","الإمام البيضاوي","al-Baydawi","tafsir",685,"0700AH","data/0685NasirDinBaydawi/0685NasirDinBaydawi.AnwarTanzil/0685NasirDinBaydawi.AnwarTanzil.ShamAY0034065-ara1",5241103,"ShamAY0034065-ara1"],["0710IbnAhmadHafizDinNasafi.Tafsir","تفسير النسفي","Tafsir al-Nasafi","الإمام النسفي","al-Nasafi","tafsir",710,"0725AH","data/0710IbnAhmadHafizDinNasafi/0710IbnAhmadHafizDinNasafi.Tafsir/0710IbnAhmadHafizDinNasafi.Tafsir.ShamAY0034061-ara1",5326979,"ShamAY0034061-ara1"],["0538JarAllahZamakhshari.Kashshaf","الكشاف","Al-Kashshaf","الزمخشري","al-Zamakhshari","tafsir",538,"0550AH","data/0538JarAllahZamakhshari/0538JarAllahZamakhshari.Kashshaf/0538JarAllahZamakhshari.Kashshaf.Shamela0023627-ara1",7839909,"Shamela0023627-ara1"],["0911Suyuti.DurrManthur","الدر المنثور","Al-Durr al-Manthur","جلال الدين السيوطي","al-Suyuti","tafsir",911,"0925AH","data/0911Suyuti/0911Suyuti.DurrManthur/0911Suyuti.DurrManthur.Shamela0012884-ara1.completed",15457321,"Shamela0012884-ara1.completed"],["0911Suyuti.TafsirJalalayn","تفسير الجلالين","Tafsir al-Jalalayn","المحلي والسيوطي","al-Mahalli & al-Suyuti","tafsir",911,"0925AH","data/0911Suyuti/0911Suyuti.TafsirJalalayn/0911Suyuti.TafsirJalalayn.Tafsir01008-ara1",2051215,"Tafsir01008-ara1"],["0873AbuZaydThacalibi.JawahirHisan","الجواهر الحسان","Al-Jawahir al-Hisan","عبد الرحمن الثعالبي","al-Tha'alibi","tafsir",873,"0875AH","data/0873AbuZaydThacalibi/0873AbuZaydThacalibi.JawahirHisan/0873AbuZaydThacalibi.JawahirHisan.Tafsir02023-ara1",4779823,"Tafsir02023-ara1"],["0597IbnJawzi.ZadMasir","زاد المسير","Zad al-Masir","ابن الجوزي","Ibn al-Jawzi","tafsir",597,"0600AH","data/0597IbnJawzi/0597IbnJawzi.ZadMasir/0597IbnJawzi.ZadMasir.ShamAY0034060-ara1",7317080,"ShamAY0034060-ara1"],["0204Shafici.Umm","الأم","Al-Umm","الإمام الشافعي","al-Shafi'i","fiqh",204,"0225AH","data/0204Shafici/0204Shafici.Umm/0204Shafici.Umm.JK000147-ara1",10828604,"JK000147-ara1"],["0204Shafici.Risala","الرسالة","Al-Risala","الإمام الشافعي","al-Shafi'i","usul",204,"0225AH","data/0204Shafici/0204Shafici.Risala/0204Shafici.Risala.ShamAY0034203-ara1",453834,"ShamAY0034203-ara1"],["0456IbnHazm.MuhallaBiAthar","المحلى بالآثار","Al-Muhalla bi'l-Athar","ابن حزم","Ibn Hazm","fiqh",456,"0475AH","data/0456IbnHazm/0456IbnHazm.MuhallaBiAthar/0456IbnHazm.MuhallaBiAthar.JK000229-ara1",13105908,"JK000229-ara1"],["0676Nawawi.Majmuc","المجموع شرح المهذب","Al-Majmu'","الإمام النووي","al-Nawawi","fiqh",676,"0700AH","data/0676Nawawi/0676Nawawi.Majmuc/0676Nawawi.Majmuc.JK000913-ara1",13395822,"JK000913-ara1"],["0676Nawawi.MinhajTalibin","منهاج الطالبين","Minhaj al-Talibin","الإمام النووي","al-Nawawi","fiqh",676,"0700AH","data/0676Nawawi/0676Nawawi.MinhajTalibin/0676Nawawi.MinhajTalibin.Shamela0012096-ara1",728025,"Shamela0012096-ara1"],["0620IbnQudamaMaqdisi.Mughni","المغني","Al-Mughni","ابن قدامة","Ibn Qudama","fiqh",620,"0625AH","data/0620IbnQudamaMaqdisi/0620IbnQudamaMaqdisi.Mughni/0620IbnQudamaMaqdisi.Mughni.ShamAY0034266-ara1",17135977,"ShamAY0034266-ara1"],["0593BurhanDinFarghaniMarghinani.HidayaFiSharhBidaya","الهداية","Al-Hidaya","المرغيناني","al-Marghinani","fiqh",593,"0600AH","data/0593BurhanDinFarghaniMarghinani/0593BurhanDinFarghaniMarghinani.HidayaFiSharhBidaya/0593BurhanDinFarghaniMarghinani.HidayaFiSharhBidaya.JK011690BK1-ara1",3367152,"JK011690BK1-ara1"],["0595IbnRushdHafid.BidayatMujtahid","بداية المجتهد","Bidayat al-Mujtahid","ابن رشد الحفيد","Ibn Rushd","fiqh",595,"0600AH","data/0595IbnRushdHafid/0595IbnRushdHafid.BidayatMujtahid/0595IbnRushdHafid.BidayatMujtahid.JK000222-ara1",2899321,"JK000222-ara1"],["0213IbnHisham.SiraNabawiyya","السيرة النبوية لابن هشام","Al-Sira al-Nabawiyya","ابن هشام","Ibn Hisham","seerah",213,"0225AH","data/0213IbnHisham/0213IbnHisham.SiraNabawiyya/0213IbnHisham.SiraNabawiyya.ShamAY0034440-ara1",2565831,"ShamAY0034440-ara1"],["0310Tabari.Tarikh","تاريخ الطبري","Tarikh al-Tabari","ابن جرير الطبري","al-Tabari","history",310,"0325AH","data/0310Tabari/0310Tabari.Tarikh/0310Tabari.Tarikh.Shamela0009783BK1-ara1.mARkdown",14109097,"Shamela0009783BK1-ara1.mARkdown"],["0774IbnKathir.Bidaya","البداية والنهاية","Al-Bidaya wa'l-Nihaya","ابن كثير","Ibn Kathir","history",774,"0775AH","data/0774IbnKathir/0774IbnKathir.Bidaya/0774IbnKathir.Bidaya.Shamela0004445-ara1.completed",21501103,"Shamela0004445-ara1.completed"],["0774IbnKathir.QisasAnbiya","قصص الأنبياء","Qasas al-Anbiya","ابن كثير","Ibn Kathir","seerah",774,"0775AH","data/0774IbnKathir/0774IbnKathir.QisasAnbiya/0774IbnKathir.QisasAnbiya.Shamela0000932-ara1",1688156,"Shamela0000932-ara1"],["0630IbnAthirCizzDin.Kamil","الكامل في التاريخ","Al-Kamil fi'l-Tarikh","ابن الأثير","Ibn al-Athir","history",630,"0650AH","data/0630IbnAthirCizzDin/0630IbnAthirCizzDin.Kamil/0630IbnAthirCizzDin.Kamil.Sham30K0045325-ara1",13341900,"Sham30K0045325-ara1"],["0748Dhahabi.SiyarAclamNubala","سير أعلام النبلاء","Siyar A'lam al-Nubala","الإمام الذهبي","al-Dhahabi","history",748,"0750AH","data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Sham30K0034515-ara1",19218946,"Sham30K0034515-ara1"],["0808IbnKhaldun.Tarikh","تاريخ ابن خلدون","Tarikh Ibn Khaldun","ابن خلدون","Ibn Khaldun","history",808,"0825AH","data/0808IbnKhaldun/0808IbnKhaldun.Tarikh/0808IbnKhaldun.Tarikh.ShamAY0033819-ara1",13220948,"ShamAY0033819-ara1"],["0230IbnSacd.TabaqatKubra","الطبقات الكبرى","Al-Tabaqat al-Kubra","ابن سعد","Ibn Sa'd","history",230,"0250AH","data/0230IbnSacd/0230IbnSacd.TabaqatKubra/0230IbnSacd.TabaqatKubra.ShamAY0034595-ara1",10850846,"ShamAY0034595-ara1"],["0505Ghazali.IhyaCulumDin","إحياء علوم الدين","Ihya Ulum al-Din","أبو حامد الغزالي","al-Ghazali","tazkiya",505,"0525AH","data/0505Ghazali/0505Ghazali.IhyaCulumDin/0505Ghazali.IhyaCulumDin.Shamela0009472-ara1.completed",7968487,"Shamela0009472-ara1.completed"],["0505Ghazali.BidayatHidaya","بداية الهداية","Bidayat al-Hidaya","أبو حامد الغزالي","al-Ghazali","tazkiya",505,"0525AH","data/0505Ghazali/0505Ghazali.BidayatHidaya/0505Ghazali.BidayatHidaya.Shamela0012718-ara1",145181,"Shamela0012718-ara1"],["0728IbnTaymiyya.CaqidaWasitiyya","العقيدة الواسطية","Al-Aqida al-Wasitiyya","ابن تيمية","Ibn Taymiyya","aqeedah",728,"0750AH","data/0728IbnTaymiyya/0728IbnTaymiyya.CaqidaWasitiyya/0728IbnTaymiyya.CaqidaWasitiyya.Shamela0022665-ara1",69483,"Shamela0022665-ara1"],["0728IbnTaymiyya.Cubudiyya","العبودية","Al-Ubudiyya","ابن تيمية","Ibn Taymiyya","aqeedah",728,"0750AH","data/0728IbnTaymiyya/0728IbnTaymiyya.Cubudiyya/0728IbnTaymiyya.Cubudiyya.Shamela0022647-ara1",174794,"Shamela0022647-ara1"],["0751IbnQayyimJawziyya.MadarijSalikin","مدارج السالكين","Madarij al-Salikin","ابن القيم","Ibn al-Qayyim","tazkiya",751,"0775AH","data/0751IbnQayyimJawziyya/0751IbnQayyimJawziyya.MadarijSalikin/0751IbnQayyimJawziyya.MadarijSalikin.JK000081-ara1",3655910,"JK000081-ara1"],["0751IbnQayyimJawziyya.ZadMacad","زاد المعاد","Zad al-Ma'ad","ابن القيم","Ibn al-Qayyim","seerah",751,"0775AH","data/0751IbnQayyimJawziyya/0751IbnQayyimJawziyya.ZadMacad/0751IbnQayyimJawziyya.ZadMacad.JK000105-ara1",5240666,"JK000105-ara1"],["0795IbnRajabHanbali.JamicCulumWaHikam","جامع العلوم والحكم","Jami' al-Ulum wa'l-Hikam","ابن رجب","Ibn Rajab","hadith",795,"0800AH","data/0795IbnRajabHanbali/0795IbnRajabHanbali.JamicCulumWaHikam/0795IbnRajabHanbali.JamicCulumWaHikam.ShamAY0033527-ara1",1745547,"ShamAY0033527-ara1"],["0597IbnJawzi.SaydKhatir","صيد الخاطر","Sayd al-Khatir","ابن الجوزي","Ibn al-Jawzi","tazkiya",597,"0600AH","data/0597IbnJawzi/0597IbnJawzi.SaydKhatir/0597IbnJawzi.SaydKhatir.JK010547-ara1",996409,"JK010547-ara1"],["0911Suyuti.Itqan","الإتقان في علوم القرآن","Al-Itqan fi Ulum al-Qur'an","جلال الدين السيوطي","al-Suyuti","quran-sciences",911,"0925AH","data/0911Suyuti/0911Suyuti.Itqan/0911Suyuti.Itqan.Shamela0011728-ara1",2404336,"Shamela0011728-ara1"],["0643IbnSalahShahrazuri.MuqaddimatCulumHadith","مقدمة ابن الصلاح","Muqaddima Ibn al-Salah","ابن الصلاح","Ibn al-Salah","hadith-sciences",643,"0650AH","data/0643IbnSalahShahrazuri/0643IbnSalahShahrazuri.MuqaddimatCulumHadith/0643IbnSalahShahrazuri.MuqaddimatCulumHadith.Shamela0022870-ara1",567854,"Shamela0022870-ara1"],["0852IbnHajarCasqalani.NukhbatFikar","نخبة الفكر","Nukhbat al-Fikar","ابن حجر العسقلاني","Ibn Hajar al-Asqalani","hadith-sciences",852,"0875AH","data/0852IbnHajarCasqalani/0852IbnHajarCasqalani.NukhbatFikar/0852IbnHajarCasqalani.NukhbatFikar.JK000434-ara1",21557,"JK000434-ara1"],["0852IbnHajarCasqalani.FathBari","فتح الباري","Fath al-Bari","ابن حجر العسقلاني","Ibn Hajar al-Asqalani","hadith",852,"0875AH","data/0852IbnHajarCasqalani/0852IbnHajarCasqalani.FathBari/0852IbnHajarCasqalani.FathBari.JK000166-ara1",30536105,"JK000166-ara1"],["0711IbnManzurIfriqi.LisanCarab","لسان العرب","Lisan al-Arab","ابن منظور","Ibn Manzur","language",711,"0725AH","data/0711IbnManzurIfriqi/0711IbnManzurIfriqi.LisanCarab/0711IbnManzurIfriqi.LisanCarab.JK000880-ara1",30325283,"JK000880-ara1"],["0817MajdDinFiruzabadi.QamusMuhit","القاموس المحيط","Al-Qamus al-Muhit","الفيروزآبادي","al-Firuzabadi","language",817,"0825AH","data/0817MajdDinFiruzabadi/0817MajdDinFiruzabadi.QamusMuhit/0817MajdDinFiruzabadi.QamusMuhit.JK001437-ara1",6085599,"JK001437-ara1"],["0395IbnFarisQazwini.MucjamMaqayis","معجم مقاييس اللغة","Mu'jam Maqayis al-Lugha","ابن فارس","Ibn Faris","language",395,"0400AH","data/0395IbnFarisQazwini/0395IbnFarisQazwini.MucjamMaqayis/0395IbnFarisQazwini.MucjamMaqayis.Shamela0021710-ara1",3768378,"Shamela0021710-ara1"],["0180Sibawayhi.KitabSibawayhi","كتاب سيبويه","Kitab Sibawayh","سيبويه","Sibawayh","language",180,"0200AH","data/0180Sibawayhi/0180Sibawayhi.KitabSibawayhi/0180Sibawayhi.KitabSibawayhi.JK006989-ara1",2639395,"JK006989-ara1"]].map(r => ({ id:r[0], ar:r[1], en:r[2], aAr:r[3], aEn:r[4], cat:r[5], death:r[6], repo:r[7], path:r[8], size:r[9], ver:r[10] }));
const CATS = [['all','كل الكتب','All books'],['featured','المختارة ٦٠','Featured 60'],['saved','المحفوظة','Saved'],['fav','المفضلة','Favourites'],['hadith','الحديث','Hadith'],['tafsir','التفسير','Tafsir'],['fiqh','الفقه','Fiqh'],['seerah','السيرة','Seerah'],['history','التاريخ','History'],['tazkiya','التزكية','Tazkiya'],['aqeedah','العقيدة','Aqeedah'],['adhkar','الأذكار','Adhkar'],['usul','الأصول','Usul'],['quran-sciences','علوم القرآن','Qur’an sciences'],['hadith-sciences','مصطلح الحديث','Hadith sciences'],['language','اللغة','Language']];
const CACHE = 'athar-openiti-downloads-v1', KEY = 'athar-openiti-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
const st = Object.assign({ fav:[], recent:[], pos:{}, dl:{ day:'', count:0 } }, load());
const DL_MAX = 60;
const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const dlToday = () => { if (!st.dl || st.dl.day !== dayKey()) { st.dl = { day: dayKey(), count: 0 }; save(st); } return st.dl; };
const dlLeft = () => Math.max(0, DL_MAX - dlToday().count);
const norm = t => String(t||'').toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,'')
  .replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
const mb = b => b < 104857 ? Math.max(1, Math.round(b/1024)) + ' KB' : (b/1048576).toFixed(b > 10485760 ? 0 : 1) + ' MB';
const urlOf = b => 'https://raw.githubusercontent.com/OpenITI/' + b.repo + '/master/' + b.path;
let ALL = CAT.slice(); const coreIds = new Set(CAT.map(b => b.id));
const byId = id => ALL.find(b => b.id === id) || CAT.find(b => b.id === id);
let catPromise = null;
const loadCatalogue = () => { if (catPromise) return catPromise;
  catPromise = fetch('openiti-catalogue.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
  .then(rows => { const core = {}; CAT.forEach(b => core[b.id] = b);
    ALL = rows.map(r => { const c = core[r[0]];
      const repo = String(r[6] || '');
      const path = r[7].startsWith('/') ? r[7].slice(1) : 'data/' + r[0].split('.')[0] + '/' + r[0] + '/' + r[0] + '.' + r[7];
      if (!/^[A-Za-z0-9_.-]+$/.test(repo) || /\.\.|[?#\\]/.test(path)) return null;
      return c || { id:r[0], ar:r[1], en:r[2] || r[1], aAr:r[3], aEn:r[4] || r[3], death:r[5], repo, path,
        size: Math.round((r[8] || 0) * 2), ver: r[7].startsWith('/') ? r[7].split('.').slice(-2).join('.') : r[7], cat:'', flags:r[9] || '' }; }).filter(Boolean);
    ALL.sort((a,b) => (coreIds.has(b.id) - coreIds.has(a.id)) || a.death - b.death || a.ar.localeCompare(b.ar));
    return ALL; });
  return catPromise; };
const rights = b => L('المصدر: OpenITI','Source: OpenITI') + ' · CC BY-NC-SA 4.0 · ' + L('', esc(b.id) + ' · ' + esc(b.ver))
  + ' · <a href="https://github.com/OpenITI/' + esc(b.repo) + '/blob/master/' + esc(b.path) + '" target="_blank" rel="noopener noreferrer">' + L('رابط المصدر','Source link') + '</a>';
let savedSet = new Set();
const refreshSaved = async () => { try { const c = await caches.open(CACHE); const ks = await c.keys();
  savedSet = new Set(ks.map(k => new URL(k.url).searchParams.get('b') || '').filter(Boolean)); } catch (e) {} return savedSet; };
const cacheKey = b => 'https://athar.local/openiti?b=' + encodeURIComponent(b.id);
async function download(b, onp) { await refreshSaved(); if (savedSet.has(b.id)) return;
  if (dlLeft() <= 0) { const e = new Error('quota'); e.code = 'quota'; throw e; }
  dlToday().count++; save(st); /* reserve, refunded on failure: parallel taps cannot bypass the cap */
  try { return await downloadNow(b, onp); } catch (e) { dlToday().count = Math.max(0, dlToday().count - 1); save(st); throw e; } }
async function downloadNow(b, onp) { const res = await fetch(urlOf(b)); if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = +res.headers.get('content-length') || b.size; let got = 0; const chunks = [];
  if (res.body && res.body.getReader) { const rd = res.body.getReader();
    for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); got += value.length; if (onp) onp(Math.min(99, Math.round(got/total*100))); } }
  else chunks.push(new Uint8Array(await res.arrayBuffer()));
  const blob = new Blob(chunks, { type:'text/plain;charset=utf-8' });
  const c = await caches.open(CACHE); await c.put(cacheKey(b), new Response(blob, { headers:{'Content-Type':'text/plain;charset=utf-8'} })); savedSet.add(b.id); }
/* cache-only: never downloads implicitly — download() runs only from a user tap */
async function textOf(b) { const c = await caches.open(CACHE); const hit = await c.match(cacheKey(b));
  return hit ? await hit.text() : ''; }
async function remove(b) { const c = await caches.open(CACHE); await c.delete(cacheKey(b)); savedSet.delete(b.id); }

/* mARkdown -> paragraphs [{h:heading level 0-3, t:text, pg:'V01P002'}] */
function parse(raw) { const out = []; let meta = true, pg = '';
  for (let line of String(raw).split(/\r?\n/)) { line = line.trimEnd();
    if (meta) { if (/^#META#Header#End#/.test(line)) meta = false; continue; }
    const pm = line.match(/PageV(\d+)P(\d+)/); if (pm) pg = 'V' + pm[1] + 'P' + pm[2];
    let t = line.replace(/PageV\d+P\d+/g,'').replace(/Milestone\d+/g,'').trim();
    if (!t || t === '######OpenITI#' || /^#META#/.test(t)) continue;
    const hm = t.match(/^###\s*(\|+)\s*(.*)$/);
    if (hm) { if (hm[2]) out.push({ h: Math.min(3, hm[1].length), t: hm[2].replace(/^#+\s*/,''), pg }); continue; }
    t = t.replace(/^#\s*/,'').replace(/^~~\s*/,'').replace(/@\w+/g,'').trim(); if (!t) continue;
    if (/^~~/.test(line.trim()) && out.length && !out[out.length-1].h) out[out.length-1].t += ' ' + t;
    else out.push({ h:0, t, pg }); }
  return out; }

const bookCard = b => { const saved = savedSet.has(b.id);
  return `<div class="card" style="margin:0 14px 8px"><div class="between" style="align-items:flex-start;gap:8px">
  <button type="button" class="grow" data-oi-open="${esc(b.id)}" style="background:none;border:none;text-align:start;color:inherit;cursor:pointer;min-height:52px">
  <b>${esc(L(b.ar,b.en))}</b><span class="note" style="display:block">${esc(L(b.aAr,b.aEn))} · ${L('ت','d.')} ${num(b.death)} ${L('هـ','AH')} · ${esc((CATS.find(c=>c[0]===b.cat)||[])[L('x','y')==='x'?1:2]||b.cat)}</span>
  <span class="note" style="display:block">${saved ? '✓ ' + L('محفوظ على الجهاز','Saved on device') : L('متاح للتنزيل','Available to download')} · ${mb(b.size)}${b.flags && b.flags.includes('o') ? ' · ' + L('نص OCR غير مصحح','uncorrected OCR') : ''}${b.flags && b.flags.includes('i') ? ' · ' + L('نسخة غير مكتملة','incomplete version') : ''}</span></button>
  <button type="button" class="chip" data-oi-fav="${esc(b.id)}" aria-pressed="${st.fav.includes(b.id)}" style="min-height:44px;min-width:44px">${st.fav.includes(b.id)?'★':'☆'}</button></div>
  <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">
  <button type="button" class="btn sm" data-oi-open="${esc(b.id)}" style="min-height:48px">${L('اقرأ','Read')}</button>
  ${saved ? `<button type="button" class="btn s2 sm" data-oi-del="${esc(b.id)}" style="min-height:48px">${L('احذف من الجهاز','Remove')}</button>`
          : `<button type="button" class="btn s2 sm" data-oi-dl="${esc(b.id)}" style="min-height:48px">${L('نزّل','Download')} · ${mb(b.size)}</button>`}
  <span class="note" data-oi-prog="${esc(b.id)}"></span></div>
  <p class="note" style="margin:6px 0 0">${rights(b)}</p></div>`; };

SCREENS.openiti = (el, p = {}) => { let cat = p.cat || 'all', q = '', limit = 60;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة التراث','Heritage Library'), L('كل الكتب متاحة · OpenITI · مجانًا','All books available · OpenITI · free'))}
  <p class="note" style="margin:0 16px 10px" data-oi-banner>${L('جارٍ تحميل فهرس كل الكتب…','Loading the all-books catalogue…')}</p>
  <div style="margin:0 14px"><input type="search" data-oi-q placeholder="${L('ابحث بعنوان أو مؤلف','Search title or author')}" style="width:100%;min-height:52px" aria-label="${L('ابحث','Search')}">
  <div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0" data-oi-cats>${CATS.map(c=>`<button type="button" class="chip" data-oi-cat="${c[0]}" aria-pressed="${cat===c[0]}" style="min-height:44px">${L(c[1],c[2])}</button>`).join('')}</div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn s2 sm" data-oi-searchsaved style="min-height:48px">${L('ابحث داخل كتبي المحفوظة','Search inside my saved books')}</button><span class="note" data-oi-savedcount></span></div>
  <div data-oi-savedres style="margin-top:10px"></div></div>
  <div data-oi-list style="margin-top:12px"></div></div>`;
  const list = el.querySelector('[data-oi-list]');
  const banner = () => { const bn = el.querySelector('[data-oi-banner]'); if (!bn) return;
    bn.textContent = L('كل كتب OpenITI العربية الأساسية متاحة هنا (' + num(ALL.length) + ' كتابًا، رخصة CC BY-NC-SA 4.0، المصدر مذكور لكل كتاب)، والمختارة ٦٠ أولًا. لا يُنزَّل أي كتاب إلا بطلبك، وبحد أقصى ٦٠ تنزيلًا لكل مستخدم في اليوم: نزّلت اليوم ' + num(dlToday().count) + ' وبقي لك ' + num(dlLeft()) + '.',
      'All primary Arabic OpenITI books are available here (' + num(ALL.length) + ' books, CC BY-NC-SA 4.0, source shown per book), featured 60 first. Nothing downloads unless you ask, max 60 downloads per user per day: you downloaded ' + num(dlToday().count) + ' today, ' + num(dlLeft()) + ' left.'); };
  const draw = () => { banner(); const n = norm(q);
    let rows = ALL.filter(b => (cat==='all' || (cat==='featured' ? coreIds.has(b.id) : cat==='saved' ? savedSet.has(b.id) : cat==='fav' ? st.fav.includes(b.id) : b.cat===cat))
      && (!n || n.split(' ').every(t => (b._s || (b._s = norm([b.ar,b.en,b.aAr,b.aEn,b.cat,b.id].join(' ')))).includes(t))));
    const total = rows.length, page = rows.slice(0, limit);
    list.innerHTML = (page.length ? page.map(bookCard).join('') : `<p class="note" style="margin:16px">${L('لا نتائج','No results')}</p>`)
      + (total > limit ? `<div style="margin:12px 14px"><button type="button" class="btn s2" data-oi-more style="min-height:52px;width:100%">${L('عرض المزيد','Show more')} · ${num(limit)} / ${num(total)}</button></div>` : '')
      + (total ? `<p class="note" style="margin:8px 16px">${num(total)} ${L('كتابًا','books')}</p>` : '');
    const sc = el.querySelector('[data-oi-savedcount]'); if (sc) sc.textContent = num(savedSet.size) + ' ' + L('محفوظ','saved') + ' · ' + num(dlLeft()) + '/' + num(DL_MAX) + ' ' + L('تنزيل متبقٍّ اليوم','downloads left today'); };
  draw(); refreshSaved().then(draw);
  loadCatalogue().then(() => { if (el.isConnected) draw(); }).catch(() => { const bn = el.querySelector('[data-oi-banner]');
    if (bn) bn.textContent = L('تعذّر تحميل فهرس كل الكتب؛ المختارة ٦٠ متاحة. تحقق من الاتصال وحاول مجددًا.','Could not load the all-books catalogue; the featured 60 are available. Check connection and retry.'); });
  let qT = null;
  el.querySelector('[data-oi-q]').oninput = e => { q = e.target.value; limit = 60; clearTimeout(qT); qT = setTimeout(draw, 220); };
  el.onclick = async e => { const c = e.target.closest('[data-oi-cat]'), f = e.target.closest('[data-oi-fav]'),
      o = e.target.closest('[data-oi-open]'), d = e.target.closest('[data-oi-dl]'), del = e.target.closest('[data-oi-del]'),
      ss = e.target.closest('[data-oi-searchsaved]');
    if (e.target.closest('[data-oi-more]')) { limit += 60; draw(); }
    if (c) { cat = c.dataset.oiCat; limit = 60; el.querySelectorAll('[data-oi-cat]').forEach(x=>x.setAttribute('aria-pressed', x===c)); draw(); }
    if (f) { const id = f.dataset.oiFav; st.fav = st.fav.includes(id) ? st.fav.filter(x=>x!==id) : [id,...st.fav]; save(st); draw(); }
    if (o) { const id = o.dataset.oiOpen; st.recent = [{id,at:Date.now()},...st.recent.filter(r=>r.id!==id)].slice(0,12); save(st); go('openitiRead', { id }); }
    if (d) { const b = byId(d.dataset.oiDl); if (!b) return; const pr = el.querySelector(`[data-oi-prog="${CSS.escape(b.id)}"]`); d.disabled = true;
      try { await download(b, pc => { if (pr) pr.textContent = num(pc) + '%'; }); draw(); }
      catch (err) { if (pr) pr.textContent = err && err.code === 'quota' ? L('بلغت حد ٦٠ تنزيلًا اليوم؛ يتجدد غدًا','Daily limit of 60 downloads reached; it resets tomorrow') : L('تعذّر التنزيل، حاول مجددًا','Download failed, try again'); d.disabled = false; draw(); const pr2 = el.querySelector(`[data-oi-prog="${CSS.escape(b.id)}"]`); if (pr2 && err && err.code === 'quota') pr2.textContent = L('بلغت حد ٦٠ تنزيلًا اليوم؛ يتجدد غدًا','Daily limit of 60 downloads reached; it resets tomorrow'); } }
    if (del) { await remove(byId(del.dataset.oiDel)); draw(); }
    if (ss) { const box = el.querySelector('[data-oi-savedres]');
      box.innerHTML = `<input type="search" data-oi-sq aria-label="${L('ابحث داخل الكتب المحفوظة','Search in saved books')}" placeholder="${L('كلمة أو عبارة داخل الكتب المحفوظة…','Word or phrase in saved books…')}" style="width:100%;min-height:52px"><div data-oi-sres></div>`;
      const inp = box.querySelector('[data-oi-sq]'), res = box.querySelector('[data-oi-sres]'); inp.focus();
      let sqT = null;
      inp.oninput = () => { clearTimeout(sqT); sqT = setTimeout(async () => { const n = norm(inp.value); if (n.length < 3) { res.innerHTML=''; return; }
        res.innerHTML = `<p class="note">${L('جارٍ البحث…','Searching…')}</p>`; const hits = [];
        for (const id of savedSet) { const b = byId(id); if (!b) continue;
          try { const paras = parse(await textOf(b));
            for (let i=0;i<paras.length && hits.length<20;i++) if (norm(paras[i].t).includes(n))
              hits.push({ b, i, t: paras[i].t.slice(0,220), pg: paras[i].pg }); } catch (e) {} }
        res.innerHTML = hits.length ? hits.map(h=>`<div class="card" style="margin-bottom:8px"><b>${esc(L(h.b.ar,h.b.en))}</b> <span class="note">${esc(h.pg||'')}</span>
          <p style="margin:6px 0">${esc(h.t)}…</p><button type="button" class="chip" data-oi-jump="${esc(h.b.id)}|${h.i}" style="min-height:44px">${L('افتح هنا','Open here')}</button></div>`).join('')
          : `<p class="note">${L('لا نتائج في الكتب المحفوظة','No results in saved books')}</p>`; }, 300); };
      box.onclick = ev => { const j = ev.target.closest('[data-oi-jump]'); if (!j) return;
        const [id, i] = j.dataset.oiJump.split('|'); go('openitiRead', { id, at:+i }); }; } };
};

SCREENS.openitiRead = (el, p = {}) => { const b = byId(p.id);
  if (!b) { el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة التراث','Heritage Library'))}<p class="note" style="margin:16px">${L('جارٍ تحميل الفهرس…','Loading catalogue…')}</p></div>`;
    loadCatalogue().then(() => { if (!el.isConnected) return; if (byId(p.id)) return SCREENS.openitiRead(el, p); if (SCREENS.openiti) SCREENS.openiti(el, {}); /* no such book: show the library, never wait forever */ })
      .catch(() => { if (el.isConnected) el.innerHTML = `<div class="scr">${title(L('مكتبة التراث','Heritage Library'))}<p class="note" style="margin:16px">${L('تعذّر تحميل الفهرس','Could not load the catalogue')}</p></div>`; });
    return; }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L(b.ar,b.en), L(b.aAr,b.aEn) + ' · ' + L('ت','d.') + ' ' + num(b.death) + ' ' + L('هـ','AH'))}
  <p class="note" style="margin:0 16px">${rights(b)} · ${mb(b.size)}</p>
  <div style="margin:12px 14px" class="row"><input type="search" data-oi-rq aria-label="${L('ابحث داخل هذا الكتاب','Search in this book')}" placeholder="${L('ابحث داخل هذا الكتاب','Search in this book')}" style="flex:1;min-height:52px">
  <button type="button" class="btn s2 sm" data-oi-toc style="min-height:52px">${L('الفهرس','Contents')}</button></div>
  <div data-oi-rres style="margin:0 14px"></div><div data-oi-body style="margin:0 14px"><p class="note">${L('جارٍ تحميل الكتاب…','Loading book…')}</p></div></div>`;
  const loadBook = () => textOf(b).then(raw => { if (!el.isConnected) return;
    if (!raw) { const body0 = el.querySelector('[data-oi-body]');
      body0.innerHTML = `<div class="card" style="margin:8px 0"><b>${L('هذا المصدر غير محفوظ على جهازك بعد','This source is not saved on your device yet')}</b>
      <p class="note">${L('لن يُنزَّل إلا بطلبك (يُحسب من حد ٦٠ تنزيلًا في اليوم، بقي لك','It downloads only when you ask (counts toward 60 downloads per day, you have')} ${num(dlLeft())}${L('). الحجم','). Size')}: ${mb(b.size)} · ${rights(b)}</p>
      <button type="button" class="btn" data-oi-rdl style="min-height:52px">${L('نزّل واقرأ','Download and read')} · ${mb(b.size)}</button>
      <span class="note" data-oi-rprog></span></div>`;
      const btn = body0.querySelector('[data-oi-rdl]'), pr = body0.querySelector('[data-oi-rprog]');
      btn.onclick = async () => { btn.disabled = true;
        try { await download(b, pc => { pr.textContent = num(pc) + '%'; }); loadBook(); }
        catch (e) { pr.textContent = e && e.code === 'quota' ? L('بلغت حد ٦٠ تنزيلًا اليوم؛ يتجدد غدًا','Daily limit of 60 downloads reached; it resets tomorrow') : L('تعذّر التنزيل، حاول مجددًا','Download failed, try again'); btn.disabled = false; } };
      return; }
    const paras = parse(raw);
    const body = el.querySelector('[data-oi-body]'); let shown = 0; const PAGE = 160;
    let start = (p.at != null ? +p.at : (st.pos[b.id] || 0)); if (start >= paras.length) start = 0;
    const renderChunk = from => { const slice = paras.slice(from, from + PAGE);
      body.innerHTML = slice.map((x,i)=> x.h
        ? `<h${x.h+1} data-pi="${from+i}" style="margin:18px 0 8px">${esc(x.t)}</h${x.h+1}>`
        : `<p data-pi="${from+i}" style="line-height:2;font-size:18px;margin:0 0 10px">${esc(x.t)}${x.pg?` <span class="note">[${esc(x.pg)}]</span>`:''}</p>`).join('')
        + `<div class="row" style="gap:8px;flex-wrap:wrap;margin:14px 0">
           ${from>0?`<button type="button" class="btn s2" data-oi-prev style="min-height:52px">${L('السابق','Previous')}</button>`:''}
           ${from+PAGE<paras.length?`<button type="button" class="btn" data-oi-next style="min-height:52px">${L('التالي','Next')} · ${num(from+PAGE)} / ${num(paras.length)}</button>`:''}
           <button type="button" class="btn s2" data-oi-copy style="min-height:52px">${L('انسخ مع الإسناد','Copy with citation')}</button>
           <button type="button" class="btn s2" data-oi-copyplain style="min-height:52px">${L('انسخ النص فقط','Copy text only')}</button></div>`;
      shown = from; st.pos[b.id] = from; save(st); window.scrollTo(0,0);
      const nx = body.querySelector('[data-oi-next]'), pv = body.querySelector('[data-oi-prev]'), cp = body.querySelector('[data-oi-copy]'), cp2 = body.querySelector('[data-oi-copyplain]');
      if (nx) nx.onclick = () => renderChunk(from + PAGE);
      if (pv) pv.onclick = () => renderChunk(Math.max(0, from - PAGE));
      if (cp) cp.onclick = async () => { const txt = slice.filter(x=>!x.h).slice(0,3).map(x=>x.t).join('\n')
        + '\n— ' + L(b.ar,b.en) + '، ' + L(b.aAr,b.aEn) + ' · OpenITI ' + b.id + ' · CC BY-NC-SA 4.0';
        try { await navigator.clipboard.writeText(txt); cp.textContent = L('تم النسخ ✓','Copied ✓'); } catch (e) {} };
      if (cp2) cp2.onclick = async () => { const txt = slice.filter(x=>!x.h).slice(0,3).map(x=>x.t).join('\n');
        try { await navigator.clipboard.writeText(txt); cp2.textContent = L('تم النسخ ✓','Copied ✓'); } catch (e) {} }; };
    renderChunk(Math.floor(start / PAGE) * PAGE);
    const rq = el.querySelector('[data-oi-rq]'), rres = el.querySelector('[data-oi-rres]');
    let rqT = null;
    rq.oninput = () => { clearTimeout(rqT); rqT = setTimeout(() => { const n = norm(rq.value); if (n.length < 3) { rres.innerHTML=''; return; }
      const hits = []; for (let i=0;i<paras.length && hits.length<20;i++) if (norm(paras[i].t).includes(n)) hits.push(i);
      rres.innerHTML = hits.length ? hits.map(i=>`<button type="button" class="set-row" data-oi-at="${i}" style="min-height:52px;width:100%;text-align:start">
        <span class="note">${esc(paras[i].pg||'')}</span> ${esc(paras[i].t.slice(0,160))}…</button>`).join('')
        : `<p class="note">${L('لا نتائج','No results')}</p>`;
      rres.onclick = ev => { const j = ev.target.closest('[data-oi-at]'); if (j) { rres.innerHTML=''; renderChunk(Math.floor(+j.dataset.oiAt / PAGE) * PAGE); } }; }, 220); };
    el.querySelector('[data-oi-toc]').onclick = () => { const heads = paras.map((x,i)=>({x,i})).filter(o=>o.x.h && o.x.h<=2).slice(0,300);
      rres.innerHTML = heads.length ? heads.map(o=>`<button type="button" class="set-row" data-oi-at="${o.i}" style="min-height:48px;width:100%;text-align:start">${esc(o.x.t)}</button>`).join('')
        : `<p class="note">${L('لا فهرس معنون في هذه النسخة','No headed contents in this version')}</p>`;
      rres.onclick = ev => { const j = ev.target.closest('[data-oi-at]'); if (j) { rres.innerHTML=''; renderChunk(Math.floor(+j.dataset.oiAt / PAGE) * PAGE); } }; };
  }).catch(() => { const body = el.querySelector('[data-oi-body]');
    if (body) body.innerHTML = `<p class="note">${L('تعذّر تحميل الكتاب. تحقق من الاتصال وحاول مجددًا.','Could not load the book. Check connection and retry.')}</p>`; });
  loadBook();
};

/* reachability: Library + More sections (wraps competitor-plus wrappers, keeps them) */
const tile = `<div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">
  <button type="button" class="tile t3" data-goto="openiti">${X.r3d ? X.r3d('library',58) : ''}<span>${L('مكتبة التراث','Heritage Library')}</span></button></div>`;
const oldLib = SCREENS.library;
if (typeof oldLib === 'function') SCREENS.library = (el, p = {}) => { oldLib(el, p);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-oi-lib]') || p.col) return;
  const box = document.createElement('div'); box.dataset.oiLib = '1';
  box.innerHTML = `<div class="eyebrow" style="margin:18px 18px 8px">${L('مكتبة التراث · كل الكتب','Heritage Library · all books')}</div>` + tile;
  scr.appendChild(box); };
const oldMore = SCREENS.more;
if (typeof oldMore === 'function') SCREENS.more = el => { oldMore(el);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-oi-more]')) return;
  const box = document.createElement('div'); box.dataset.oiMore = '1';
  box.innerHTML = `<div class="eyebrow" style="margin:18px 18px 8px">${L('مكتبة التراث','Heritage Library')}</div>` + tile;
  scr.appendChild(box); };
window.__OPENITI = { CAT, get ALL(){ return ALL; }, loadCatalogue, DL_MAX, dlToday, dlLeft, parse, download, textOf, remove, refreshSaved };
const c = X.cur, hm = window.ATHAR_MAP.hash().match(/^#\/?(openiti)\b/);
if (hm && (!c || c.r !== 'openiti')) go('openiti', {}); else if (c && /^(more|library)$/.test(c.r)) X.render();
}; boot(); })();
