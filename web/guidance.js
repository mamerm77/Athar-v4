/* ATHAR guidance overlay (3.99.55): how-to instructions show once, as a
   docked overlay, then never again for the same user — except when that
   page itself changed. Re-show iff GUIDE[page].changedIn > seen[page].ver;
   a version bump alone never re-shows. Builders: when you change a page's
   interaction, bump its changedIn in the same commit and update its steps.
   Urdu (ur) and Indonesian (id) guidance strings are drafts; native-speaker
   review is still owed.
   Fail-silent: any error here leaves the app exactly as it was.
   SANAD untouched (its entry is external chrome only); no sacred text is
   quoted, covered permanently, or animated. */
(function () {
  'use strict';
  try {
    var VER = '3.99.55';
    var S_ = function (ar, en, ur, id) { return { ar: ar, en: en, ur: ur, id: id }; };
    var UI = {
      whatsNew: S_('ما الجديد', 'What’s new', 'نیا کیا ہے', 'Yang baru'),
      eyebrow: S_('إرشاد — يظهر مرة واحدة', 'Guidance — shown once', 'رہنمائی — ایک بار دکھائی جاتی ہے', 'Panduan — tampil sekali'),
      aria: S_('إرشاد، يظهر مرة واحدة', 'guidance, shown once', 'رہنمائی، ایک بار دکھائی جاتی ہے', 'panduan, tampil sekali'),
      skip: S_('تخطَّ', 'Skip', 'چھوڑیں', 'Lewati'),
      next: S_('التالي', 'Next', 'اگلا', 'Berikutnya'),
      done: S_('فهمت', 'Got it', 'سمجھ گیا', 'Mengerti'),
      badgeNew: S_('جديد', 'New', 'نیا', 'Baru'),
      badgeChanged: S_('تغيّر في ', 'Changed in ', 'تبدیل ہوا ', 'Diubah di '),
      badgeSeen: S_('شوهد', 'Seen', 'دیکھا گیا', 'Sudah dilihat'),
      helpTitle: S_('إرشادات الصفحات', 'Page guidance', 'صفحات کی رہنمائی', 'Panduan halaman'),
      helpNote: S_(
        'كل إرشاد يظهر مرة واحدة بعد تثبيت التطبيق ويختفي خلال ثلاث ثوانٍ. لقراءته كاملًا افتحه من هنا.',
        'Each guide shows once after you install the app and leaves in three seconds. Open it here to read it in full.',
        'ہر رہنمائی ایپ انسٹال کرنے کے بعد ایک بار دکھائی جاتی ہے اور تین سیکنڈ میں چلی جاتی ہے۔ مکمل پڑھنے کے لیے اسے یہاں سے کھولیں۔',
        'Setiap panduan tampil sekali setelah aplikasi dipasang dan hilang dalam tiga detik. Buka di sini untuk membacanya lengkap.'
      ),
      resetAll: S_('تصفير كل الإرشادات', 'Reset all guidance', 'تمام رہنمائیاں ری سیٹ کریں', 'Atur ulang semua panduan')
    };
    var GUIDE = {
      today: { routes: ['today'], changedIn: VER, title: S_('اليوم', 'Today', 'آج', 'Hari ini'), steps: [
        S_('فوانيس الصلوات: المس الفانوس بعد الصلاة ليضيء، ثم تابع إلى الأذكار.', 'Prayer lanterns: touch a lantern after you pray to light it, then go on to the adhkar.', 'نماز کے فانوس: نماز کے بعد فانوس کو چھوئیں تاکہ وہ روشن ہو جائے، پھر اذکار کی طرف بڑھیں۔', 'Lentera salat: sentuh lentera setelah salat untuk menyalakannya, lalu lanjutkan ke zikir.'),
        S_('بطاقة «لهذه الساعة» تتغير مع وقت اليوم، وآية اليوم تفتح في المصحف.', 'The “for this hour” card changes with the time of day, and the ayah of the day opens in the Mushaf.', '«اس وقت کے لیے» کارڈ دن کے وقت کے ساتھ بدلتا ہے، اور آج کی آیت مصحف میں کھلتی ہے۔', 'Kartu “untuk saat ini” berubah mengikuti waktu, dan ayat hari ini terbuka di Mushaf.'),
        S_('كل الأدوات السريعة مفتوحة أسفل الصفحة، ومن «المزيد» تصل إلى كل شيء والبحث يجده بالعربية أو الإنجليزية.', 'All Quick Tools are expanded at the bottom of Today; More reaches everything and search finds any tool in Arabic or English.', 'تمام فوری ٹولز صفحے کے نیچے کھلے ہیں؛ «مزید» سے ہر چیز تک رسائی ملتی ہے اور تلاش عربی یا انگریزی میں کسی بھی ٹول کو ڈھونڈ لیتی ہے۔', 'Semua Alat Cepat terbuka di bagian bawah Hari ini; Lainnya membuka semuanya dan pencarian menemukan alat apa pun dalam bahasa Arab atau Inggris.')] },
      prayers: { routes: ['salah', 'prayers', 'tracker'], changedIn: VER, title: S_('الصلاة', 'Prayers', 'نماز', 'Salat'), steps: [
        S_('المس الفانوس لتسجيل الصلاة، واختر كيف صلّيتها: جماعة، في وقتها، متأخرة، أو قضاء.', 'Touch a lantern to log the prayer, then choose how you prayed it: in congregation, on time, late, or made up.', 'نماز درج کرنے کے لیے فانوس کو چھوئیں، پھر منتخب کریں کہ کیسے پڑھی: باجماعت، وقت پر، دیر سے، یا قضا۔', 'Sentuh lentera untuk mencatat salat, lalu pilih cara mengerjakannya: berjamaah, tepat waktu, terlambat, atau qada.'),
        S_('المس مرة أخرى للتراجع. لا سلاسل ولا نسب ولا لوم هنا.', 'Touch again to undo. No streaks, percentages, or blame here.', 'واپس لینے کے لیے دوبارہ چھوئیں۔ یہاں کوئی سلسلہ بندی، فیصد یا ملامت نہیں۔', 'Sentuh lagi untuk membatalkan. Tidak ada skor beruntun, persentase, atau rasa bersalah di sini.'),
        S_('إن اختلف وقت عن مسجدك، عدّل الطريقة والدقائق من إعدادات المواقيت.', 'If a time differs from your mosque, adjust the method and minutes in prayer settings.', 'اگر کوئی وقت آپ کی مسجد سے مختلف ہو تو نماز کے اوقات کی ترتیبات میں طریقہ اور منٹ درست کریں۔', 'Jika waktu berbeda dengan masjid Anda, sesuaikan metode dan menit di pengaturan waktu salat.')] },
      quran: { routes: ['quran'], changedIn: '3.99.62', title: S_('القرآن', 'Qur’an', 'قرآن', 'Al-Qur’an'), steps: [
        S_('صفحة القرآن عشرون باباً فقط، والاسم على الصورة. المس أي باب للدخول إلى ما يخصه وحده — لا سور ولا نص ولا بحث هنا مباشرة.', 'The Qur’an page is twenty doors only, each name on its artwork. Tap any door to enter only what belongs to it — no surahs, text or search here directly.', 'قرآن کے صفحے پر صرف بیس دروازے ہیں اور ہر نام تصویر پر لکھا ہے۔ کسی بھی دروازے کو چھوئیں تو صرف اسی کی چیزیں کھلیں گی؛ یہاں براہِ راست سورتیں، متن یا تلاش نہیں۔', 'Halaman Al-Qur’an hanya berisi dua puluh pintu, dengan nama di gambarnya. Sentuh satu pintu untuk membuka isinya saja; tidak ada surah, teks, atau pencarian langsung di sini.'),
        S_('كل باب لوظائفه فقط: المجيد والذهبي وطيبة والمطبوع كلٌّ وحده، والتفسير والإعراب والقراءات والبحث والعلامات والتنزيل كلٌّ في بابه — ولم يُحذف شيء، كل شيء على بعد لمستين.', 'Each door holds only its own functions: Majeed, Golden, Tayiba and Printed each alone; tafsir, i‘rab, qira’at, search, bookmarks and downloads each in its door — nothing removed, everything within two taps.', 'ہر دروازے میں صرف اسی کے کام ہیں: مجید، سنہری، طیبہ اور مطبوعہ الگ الگ؛ تفسیر، اعراب، قراءات، تلاش، نشانیاں اور ڈاؤن لوڈ بھی اپنے اپنے دروازے میں۔ کچھ حذف نہیں ہوا، سب کچھ دو چھونے کے فاصلے پر ہے۔', 'Setiap pintu hanya berisi fungsinya sendiri: Majeed, Golden, Tayiba, dan Cetak masing-masing terpisah; tafsir, i‘rab, qira’at, pencarian, penanda, dan unduhan di pintunya sendiri. Tidak ada yang dihapus; semuanya dalam dua sentuhan.'),
        S_('المصحف الجديد (المدينة) أولاً ودائماً متاح، ثم الأخضر، ثم ورش — والتبديل يحفظ مكانك.', 'The New Madinah Mushaf is first and always available, then Green, then Warsh — switching keeps your place.', 'نیا مصحفِ مدینہ پہلے نمبر پر اور ہمیشہ دستیاب ہے، پھر سبز، پھر ورش — نسخہ بدلنے پر آپ کی جگہ محفوظ رہتی ہے۔', 'Mushaf Madinah Baru ada di urutan pertama dan selalu tersedia, lalu Hijau, lalu Warsy — berpindah edisi tetap menjaga posisi bacaan Anda.')] },
      mushaf: { routes: ['printed', 'reader', 'qread', 'spread', 'majeed', 'tayiba', 'golden', 'qpages'], changedIn: VER, title: S_('المصحف', 'Mushaf', 'مصحف', 'Mushaf'), steps: [
        S_('اسحب أو المس طرف الصفحة لقلبها، ومكانك محفوظ عند تبديل النسخة.', 'Swipe or touch the page edge to turn the page; your place is kept when you switch editions.', 'صفحہ پلٹنے کے لیے سوائپ کریں یا کنارے کو چھوئیں؛ نسخہ بدلنے پر آپ کی جگہ محفوظ رہتی ہے۔', 'Geser atau sentuh tepi halaman untuk membalik halaman; posisi Anda tetap tersimpan saat berganti edisi.'),
        S_('المس آية للتفسير والإعراب والصوت، واضغط مطولاً لوضع علامة.', 'Touch an ayah for tafsir, i‘rab and audio; press and hold to bookmark.', 'تفسیر، اعراب اور آڈیو کے لیے آیت کو چھوئیں؛ نشانی لگانے کے لیے دیر تک دبائیں۔', 'Sentuh ayat untuk tafsir, i‘rab, dan audio; tekan lama untuk menandai.'),
        S_('التمرير التلقائي يبدأ من أدوات الصفحة، وسرعته لك، ولمس الصفحة يوقفه.', 'Auto-scroll starts from the page tools, its speed is yours, and touching the page pauses it.', 'خودکار اسکرول صفحے کے ٹولز سے شروع ہوتا ہے، رفتار آپ کی مرضی کی ہے، اور صفحے کو چھونے سے یہ رک جاتا ہے۔', 'Gulir otomatis dimulai dari alat halaman, kecepatannya Anda atur sendiri, dan menyentuh halaman akan menjedanya.')] },
      'mushaf-library': { routes: ['mushafs', 'qmushafs'], changedIn: VER, title: S_('مكتبة المصاحف', 'Mushaf library', 'مکتبۂ مصاحف', 'Perpustakaan mushaf'), steps: [
        S_('كل مصحف بغلافه الحقيقي واسمه على الصورة. التنزيل بطلبك فقط.', 'Every mushaf has its real cover with its name on the artwork. Downloads happen only when you ask.', 'ہر مصحف کا اپنا اصلی سرورق ہے اور تصویر پر اس کا نام ہے۔ ڈاؤن لوڈ صرف آپ کے کہنے پر ہوتا ہے۔', 'Setiap mushaf menampilkan sampul aslinya beserta namanya di gambar. Unduhan hanya berjalan saat Anda minta.'),
        S_('التبديل بين النسخ يحفظ مكان قراءتك.', 'Switching editions keeps your reading place.', 'نسخوں کے درمیان تبدیلی سے آپ کی قراءت کی جگہ محفوظ رہتی ہے۔', 'Berpindah edisi tetap menjaga posisi bacaan Anda.')] },
      listen: { routes: ['audio', 'qlisten', 'playlist', 'gplayer', 'gaudio', 'stream'], changedIn: VER, title: S_('الاستماع', 'Listening', 'تلاوت سننا', 'Mendengarkan'), steps: [
        S_('اختر القارئ، والمتابعة كلمةً كلمة تظهر حيث توقيت القارئ متاح.', 'Choose a reciter; word-by-word following appears where that reciter is timed.', 'قاری منتخب کریں؛ جہاں اس قاری کی اوقات بندی دستیاب ہو وہاں لفظ بہ لفظ متابعت نظر آتی ہے۔', 'Pilih qari; penyorotan kata per kata muncul jika penanda waktu qari tersebut tersedia.'),
        S_('مؤقّت النوم يخفّض الصوت تدريجياً ثم يوقف.', 'The sleep timer fades the sound down, then stops.', 'نیند کا ٹائمر آواز کو آہستہ آہستہ کم کر کے بند کر دیتا ہے۔', 'Pengatur waktu tidur mengecilkan suara perlahan, lalu berhenti.')] },
      adhkar: { routes: ['adhkar'], changedIn: VER, whatsNew: true, title: S_('الأذكار', 'Adhkar', 'اذکار', 'Zikir'), steps: [
        S_('المس البطاقة للعدّ التنازلي، والرقم الكبير هو المتبقي.', 'Touch the card to count down; the big number is what remains.', 'الٹی گنتی کے لیے کارڈ کو چھوئیں؛ بڑا عدد باقی تعداد دکھاتا ہے۔', 'Sentuh kartu untuk menghitung mundur; angka besar menunjukkan sisa hitungan.'),
        S_('اسحب يميناً للسابق ويساراً للتالي — السحب لا يعدّ أبداً، والمس لا يغيّر الذكر.', 'Swipe right for previous and left for next — swiping never counts, and touching never changes the dhikr.', 'پچھلے کے لیے دائیں اور اگلے کے لیے بائیں سوائپ کریں — سوائپ کبھی گنتی نہیں کرتا اور چھونے سے ذکر نہیں بدلتا۔', 'Geser ke kanan untuk sebelumnya dan ke kiri untuk berikutnya — menggeser tidak pernah menghitung, dan menyentuh tidak mengganti zikir.'),
        S_('جديد: زر «المسبحة بملء الشاشة» صار هادئاً أسفل البطاقة بدل لافتة تتكرر.', 'New: the full-screen misbaha is now a quiet button under the card instead of a repeating banner.', 'نیا: «پوری اسکرین تسبیح» اب بار بار آنے والے بینر کے بجائے کارڈ کے نیچے ایک پرسکون بٹن ہے۔', 'Baru: tombol tasbih layar penuh kini menjadi tombol tenang di bawah kartu, bukan spanduk berulang.')] },
      tasbih: { routes: ['tasbih', 'athar', 'gbeads'], changedIn: VER, title: S_('المسبحة', 'Tasbih', 'تسبیح', 'Tasbih'), steps: [
        S_('المس أي مكان للعدّ، والعدّاد الكبير في الوسط.', 'Touch anywhere to count; the big counter stays centred.', 'گننے کے لیے کہیں بھی چھوئیں؛ بڑا کاؤنٹر درمیان میں رہتا ہے۔', 'Sentuh di mana saja untuk menghitung; penghitung besar tetap di tengah.'),
        S_('اسحب لتغيير الذكر — السحب لا يعدّ أبداً.', 'Swipe to change the dhikr — swiping never counts.', 'ذکر بدلنے کے لیے سوائپ کریں — سوائپ کبھی گنتی نہیں کرتا۔', 'Geser untuk mengganti zikir — menggeser tidak pernah menghitung.'),
        S_('كل شيء آخر في الشريط الجانبي العلوي: الشكل والصوت والأرقام اختيارك.', 'Everything else lives in the top sidebar: shape, sound and numerals are your choice.', 'باقی سب کچھ اوپر والے سائیڈ بار میں ہے: شکل، آواز اور اعداد آپ کی مرضی کے ہیں۔', 'Pengaturan lainnya ada di bilah samping atas: bentuk, suara, dan angka sesuai pilihan Anda.')] },
      'post-prayer': { routes: [], changedIn: VER, title: S_('أذكار بعد الصلاة', 'After-prayer adhkar', 'نماز کے بعد کے اذکار', 'Zikir setelah salat'), steps: [
        S_('ذكر واحد في الوسط: المس للعدّ، والحلقة حول الرقم تُظهر المتبقي.', 'One dhikr centred: touch to count, and the ring around the number shows what remains.', 'درمیان میں ایک ذکر: گننے کے لیے چھوئیں، اور عدد کے گرد حلقہ باقی تعداد دکھاتا ہے۔', 'Satu zikir di tengah: sentuh untuk menghitung, dan lingkaran di sekitar angka menunjukkan sisanya.'),
        S_('اسحب للتنقل بين الأذكار، وتخطَّ أو تراجع في أي وقت — الجزئي محفوظ.', 'Swipe between adhkar, skip or undo any time — partial counts are kept.', 'اذکار کے درمیان سوائپ کریں، کسی بھی وقت چھوڑیں یا واپس لیں — ادھوری گنتی محفوظ رہتی ہے۔', 'Geser di antara zikir, lewati atau batalkan kapan saja — hitungan sebagian tetap tersimpan.'),
        S_('«عدّ في المسبحة» ينقل الذكر إلى المسبحة بنفس العدد، ويتزامنان.', '“Count in the misbaha” moves the dhikr into the tasbih with the same count, kept in sync.', '«تسبیح میں گنیں» ذکر کو اسی تعداد کے ساتھ تسبیح میں لے جاتا ہے، اور دونوں ہم آہنگ رہتے ہیں۔', '“Hitung di tasbih” memindahkan zikir ke tasbih dengan jumlah yang sama dan tetap sinkron.')] },
      masjid: { routes: ['nearm', 'mosques', 'masjid', 'halal'], changedIn: VER, title: S_('المساجد القريبة', 'Near masjids', 'قریبی مساجد', 'Masjid terdekat'), steps: [
        S_('المساجد القريبة على خريطة كاملة، والبحث والاتجاهات من نفس الصفحة.', 'Near masjids on a full-screen map, with search and directions on the same page.', 'قریبی مساجد پورے نقشے پر، اور تلاش و سمتیں اسی صفحے پر۔', 'Masjid terdekat tampil di peta layar penuh, dengan pencarian dan arah di halaman yang sama.'),
        S_('موقعك يُستخدم فقط عندما تفتح هذه الصفحة.', 'Your location is used only when you open this page.', 'آپ کا مقام صرف اسی وقت استعمال ہوتا ہے جب آپ یہ صفحہ کھولتے ہیں۔', 'Lokasi Anda hanya digunakan saat Anda membuka halaman ini.')] },
      qibla: { routes: ['qibla'], changedIn: VER, title: S_('القبلة', 'Qibla', 'قبلہ', 'Kiblat'), steps: [
        S_('البوصلة تشير إلى القبلة مع الدرجة والمسافة إلى مكة.', 'The compass points to the qibla, with the bearing and distance to Makkah.', 'قطب نما قبلے کی سمت، زاویہ اور مکہ تک فاصلہ دکھاتا ہے۔', 'Kompas menunjuk ke arah kiblat, lengkap dengan sudut dan jarak ke Makkah.'),
        S_('إن تحركت الإبرة كثيراً، حرّك الهاتف على شكل ثمانية للمعايرة.', 'If the needle wanders, move the phone in a figure eight to calibrate.', 'اگر سوئی زیادہ ہلے تو درستگی کے لیے فون کو 8 کی شکل میں گھمائیں۔', 'Jika jarum bergerak tidak stabil, gerakkan ponsel membentuk angka delapan untuk kalibrasi.')] },
      explore: { routes: ['explore', 'discover'], changedIn: VER, title: S_('استكشف', 'Explore', 'دریافت کریں', 'Jelajahi'), steps: [
        S_('ابحث بالعربية أو الإنجليزية، والأرفف تجمع كل قسم في مكانه.', 'Search in Arabic or English; the shelves gather each section in its place.', 'عربی یا انگریزی میں تلاش کریں؛ شیلف ہر حصے کو اس کی جگہ جمع رکھتے ہیں۔', 'Cari dalam bahasa Arab atau Inggris; rak-rak mengumpulkan setiap bagian di tempatnya.'),
        S_('كل بلاطة تفتح صفحتها كاملة.', 'Every tile opens its full page.', 'ہر کارڈ اپنا پورا صفحہ کھولتا ہے۔', 'Setiap ubin membuka halaman lengkapnya.')] },
      more: { routes: ['more', 'gtools'], changedIn: VER, title: S_('المزيد', 'More', 'مزید', 'Lainnya'), steps: [
        S_('كل صفحات أثر طيّب مصنفة هنا، والبحث في الأعلى يجد أي أداة.', 'Every Athar Tayyib page is grouped here, and search at the top finds any tool.', 'اثر طیب کے تمام صفحات یہاں ترتیب سے ہیں، اور اوپر تلاش کسی بھی ٹول کو ڈھونڈ لیتی ہے۔', 'Semua halaman Athar Tayyib dikelompokkan di sini, dan pencarian di atas menemukan alat apa pun.')] },
      heritage: { routes: ['heritage', 'openiti'], changedIn: VER, title: S_('المكتبة التراثية', 'Heritage Library', 'تراثی مکتبہ', 'Perpustakaan Turats'), steps: [
        S_('كل الكتب متاحة، والتنزيل بطلبك فقط — حتى ٦٠ تنزيلاً في اليوم.', 'All books are available and download only when you ask — up to 60 downloads a day.', 'تمام کتابیں دستیاب ہیں اور صرف آپ کے کہنے پر ڈاؤن لوڈ ہوتی ہیں — روزانہ 60 تک۔', 'Semua kitab tersedia dan hanya diunduh saat Anda minta — hingga 60 unduhan per hari.'),
        S_('درجات الحقوق مكتوبة بصدق على كل مصدر.', 'Rights tiers are stated honestly on every source.', 'ہر ماخذ پر حقوق کی حیثیت دیانت داری سے لکھی ہے۔', 'Tingkat hak cipta dinyatakan dengan jujur pada setiap sumber.')] },
      videos: { routes: ['watch', 'gvideo', 'lessons', 'courses'], changedIn: VER, title: S_('الدروس والفيديو', 'Lessons & video', 'دروس اور ویڈیوز', 'Pelajaran & video'), steps: [
        S_('السلاسل أولاً، وبطاقة كل درس بصورته واسم صاحبه.', 'Series come first; each lesson card shows its picture and its teacher’s name.', 'سلسلے پہلے آتے ہیں؛ ہر درس کے کارڈ پر اس کی تصویر اور استاد کا نام ہوتا ہے۔', 'Seri ditampilkan lebih dulu; setiap kartu pelajaran menampilkan gambar dan nama pengajarnya.')] },
      scholars: { routes: ['greciter', 'gmedia'], changedIn: VER, title: S_('العلماء والقراء', 'Scholars & reciters', 'علماء اور قراء', 'Ulama & qari'), steps: [
        S_('تصفح العلماء والمتحدثين، واستمع من صفحة كل واحد.', 'Browse scholars and speakers, and listen from each one’s page.', 'علماء اور مقررین کو دیکھیں، اور ہر ایک کے صفحے سے سنیں۔', 'Telusuri ulama dan pembicara, lalu dengarkan langsung dari halaman masing-masing.')] },
      hifz: { routes: ['hifzstudio', 'srs', 'recall', 'mistakes'], changedIn: VER, title: S_('الحفظ', 'Hifz', 'حفظ', 'Hafalan'), steps: [
        S_('اختر مقدارك، وكرر، ثم اخفِ النص واسترجعه آيةً آية.', 'Choose your portion, repeat it, then hide the text and recall it ayah by ayah.', 'اپنا حصہ منتخب کریں، دہرائیں، پھر متن چھپا کر آیت بہ آیت یاد سے سنائیں۔', 'Pilih porsi Anda, ulangi, lalu sembunyikan teks dan ingat kembali ayat demi ayat.'),
        S_('المستحق والضعيف يظهران في الأعلى لتراجعهما أولاً.', 'Due and weak portions surface first for review.', 'دہرائی کے مستحق اور کمزور حصے سب سے اوپر دکھائے جاتے ہیں تاکہ آپ پہلے ان کا اعادہ کریں۔', 'Bagian yang perlu diulang dan masih lemah tampil paling atas agar Anda murajaah lebih dulu.')] },
      recite: { routes: ['recite', 'reciteb'], changedIn: VER, title: S_('سمّع', 'Recite', 'سنائیں', 'Setor bacaan'), steps: [
        S_('يطلب الميكروفون عند بدء التسميع فقط.', 'The microphone is asked for only when you start reciting.', 'مائیکروفون صرف اسی وقت مانگا جاتا ہے جب آپ سنانا شروع کرتے ہیں۔', 'Mikrofon hanya diminta saat Anda mulai membaca.'),
        S_('هذه مساعدة متابعة للدراسة، لا تصحيح كامل ولا إجازة — مكتوب ذلك بصدق في الصفحة.', 'This is a follow-along study aid, not full correction or an ijaza — stated honestly on the page.', 'یہ مطالعے میں ساتھ دینے والا معاون ہے، مکمل تصحیح یا اجازہ نہیں — یہ بات صفحے پر صاف لکھی ہے۔', 'Ini adalah alat bantu belajar pendamping, bukan koreksi penuh atau ijazah — dinyatakan jujur di halaman ini.')] },
      sanad: { routes: ['sanad'], changedIn: VER, title: S_('سند', 'SANAD', 'سند', 'SANAD'), steps: [
        S_('المس سند مرة واحدة وتكلم؛ يبقى يستمع للمتابعة، والمسه للإيقاف.', 'Touch SANAD once and speak; it keeps listening for follow-ups, and touch again to stop.', 'سند کو ایک بار چھوئیں اور بولیں؛ وہ اگلے سوال کے لیے سنتا رہتا ہے، اور روکنے کے لیے دوبارہ چھوئیں۔', 'Sentuh SANAD sekali lalu berbicara; ia terus mendengarkan pertanyaan lanjutan, dan sentuh lagi untuk berhenti.'),
        S_('اسأل بالصوت عن أي صفحة، وأسلوبه — مختصر أو هادئ أو مفصّل — اختيارك.', 'Ask by voice about any page; its manner — brief, calm or detailed — is yours to choose.', 'آواز سے کسی بھی صفحے کے بارے میں پوچھیں؛ اس کا انداز — مختصر، پرسکون یا مفصل — آپ خود چنیں۔', 'Tanyakan halaman apa saja dengan suara; gayanya — singkat, tenang, atau rinci — bebas Anda pilih.')] },
      fonts: { routes: ['fonts'], changedIn: VER, title: S_('الخطوط', 'Fonts', 'فونٹس', 'Huruf'), steps: [
        S_('كل خط بمثاله وأيقونته في صفحة واحدة.', 'Every typeface with its example and icon, on one page.', 'ہر خط اپنی مثال اور آئیکن کے ساتھ ایک ہی صفحے پر ہے۔', 'Setiap jenis huruf beserta contoh dan ikonnya ada di satu halaman.'),
        S_('حجم خط القرآن له ضبطه الخاص، وصفحات المصحف المطبوعة لا تتغير.', 'Qur’an text size has its own control, and printed mushaf pages never rescale.', 'قرآن کے متن کے سائز کا اپنا الگ اختیار ہے، اور مطبوعہ مصحف کے صفحات کا سائز نہیں بدلتا۔', 'Ukuran teks Al-Qur’an memiliki pengatur tersendiri, dan halaman mushaf cetak tidak pernah berubah ukuran.')] },
      'settings-help': { routes: ['settings'], changedIn: VER, title: S_('الإعدادات والمساعدة', 'Settings & Help', 'ترتیبات اور مدد', 'Pengaturan & Bantuan'), steps: [
        S_('في أسفل الإعدادات: «المساعدة» تعيد أي إرشاد متى شئت، أو تصفّر كل الإرشادات.', 'At the bottom of Settings, Help replays any guide whenever you wish, or resets all guidance.', 'ترتیبات کے آخر میں: «مدد» جب چاہیں کوئی بھی رہنمائی دوبارہ دکھاتی ہے، یا سب کو ری سیٹ کر دیتی ہے۔', 'Di bagian bawah Pengaturan, Bantuan memutar ulang panduan kapan saja, atau mengatur ulang semua panduan.'),
        S_('الإرشاد يُحفظ على هذا الجهاز فقط.', 'Guidance is remembered on this device only.', 'رہنمائی صرف اسی آلے پر محفوظ رہتی ہے۔', 'Panduan hanya disimpan di perangkat ini.')] },
      zakat: { routes: ['zakat', 'fitr'], changedIn: VER, title: S_('الزكاة', 'Zakat', 'زکوٰۃ', 'Zakat'), steps: [
        S_('أدخل مالك خطوةً خطوة، والنصاب بسعر الذهب الذي تدخله.', 'Enter what you own step by step; nisab uses the gold price you enter.', 'اپنا مال قدم بہ قدم درج کریں؛ نصاب آپ کی درج کردہ سونے کی قیمت سے نکالا جاتا ہے۔', 'Masukkan harta Anda langkah demi langkah; nisab memakai harga emas yang Anda masukkan.'),
        S_('النتيجة مسودة للحساب — أكّدها مع عالم تثق به.', 'The result is a calculation draft — confirm it with a scholar you trust.', 'نتیجہ حساب کا مسودہ ہے — اسے کسی قابلِ اعتماد عالم سے تصدیق کروائیں۔', 'Hasilnya adalah draf perhitungan — pastikan kembali bersama ulama yang Anda percaya.')] },
      names: { routes: ['names'], changedIn: VER, title: S_('أسماء الله الحسنى', '99 Names', 'اسمائے حسنیٰ', 'Asmaul Husna'), steps: [
        S_('كل اسم بمعناه وموضعه من القرآن ودعاء وعمل به.', 'Each name with its meaning, its place in the Qur’an, a du‘a and an action.', 'ہر نام اپنے معنی، قرآن میں اس کے مقام، ایک دعا اور عمل کے ساتھ۔', 'Setiap nama lengkap dengan maknanya, letaknya dalam Al-Qur’an, doa, dan amalan.')] },
      calendar: { routes: ['hcal', 'timetable', 'hconv'], changedIn: VER, title: S_('التقويم', 'Calendar', 'کیلنڈر', 'Kalender'), steps: [
        S_('التاريخان الهجري والميلادي معاً في كل خلية، وجدول الشهر قابل للمشاركة.', 'Hijri and Gregorian dates together in every cell; the month timetable can be shared.', 'ہر خانے میں ہجری اور عیسوی دونوں تاریخیں ہیں، اور مہینے کا جدول شیئر کیا جا سکتا ہے۔', 'Tanggal Hijriah dan Masehi tampil bersama di setiap kotak; jadwal bulanan dapat dibagikan.')] },
      ramadan: { routes: ['ramadan', 'fasting', 'ramadanplus'], changedIn: VER, title: S_('رمضان والصيام', 'Ramadan & fasting', 'رمضان اور روزے', 'Ramadan & puasa'), steps: [
        S_('السحور والإفطار والعدّ التنازلي، وضبط ± يومين لأم القرى مكتوب بصدق.', 'Suhoor, iftar and the countdown, with the Umm al-Qura ±2-day setting stated honestly.', 'سحری، افطار اور الٹی گنتی، اور ام القریٰ کے ±2 دن کے فرق کی وضاحت دیانت داری سے موجود ہے۔', 'Sahur, berbuka, dan hitung mundur, dengan pengaturan ±2 hari Umm al-Qura yang dinyatakan jujur.')] },
      kids: { routes: ['kids', 'kidw', 'gkids', 'qaida', 'stories'], changedIn: VER, title: S_('الأطفال', 'Kids', 'بچے', 'Anak-anak'), steps: [
        S_('قصص وقاعدة وأنشطة للأطفال، كل بلاطة تفتح صفحتها.', 'Stories, Qaida and activities for children; every tile opens its page.', 'بچوں کے لیے کہانیاں، قاعدہ اور سرگرمیاں؛ ہر کارڈ اپنا صفحہ کھولتا ہے۔', 'Cerita, Qaida, dan aktivitas untuk anak; setiap ubin membuka halamannya.')] },
      library: { routes: ['library', 'qlib', 'glib', 'mhadith', 'hadith'], changedIn: VER, title: S_('المكتبة', 'Library', 'لائبریری', 'Perpustakaan'), steps: [
        S_('رفوف التفسير والحديث والكتب، والبحث يجد أي عنوان.', 'Shelves of tafsir, hadith and books; search finds any title.', 'تفسیر، حدیث اور کتب کے شیلف؛ تلاش کوئی بھی عنوان ڈھونڈ لیتی ہے۔', 'Rak tafsir, hadis, dan buku; pencarian menemukan judul apa pun.')] },
      khatmah: { routes: ['khatmah', 'khplans', 'gkhatmah'], changedIn: VER, title: S_('الختمة', 'Khatmah', 'ختمہ', 'Khatam'), steps: [
        S_('اختر خطتك، وورد اليوم يظهر بمقداره، وتقدمك محفوظ.', 'Choose a plan; today’s portion shows its amount and your progress is kept.', 'اپنا منصوبہ چنیں؛ آج کا ورد اپنی مقدار کے ساتھ نظر آتا ہے اور آپ کی پیش رفت محفوظ رہتی ہے۔', 'Pilih rencana Anda; porsi hari ini tampil sesuai jumlahnya dan progres Anda tetap tersimpan.')] }
    };
    var ROUTE2PAGE = {};
    Object.keys(GUIDE).forEach(function (id) { GUIDE[id].routes.forEach(function (r) { ROUTE2PAGE[r] = id; }); });

    function ax() { return window.__AX || null; }
    function state() { var X = ax(); return X && X.S; }
    function save() { var X = ax(); if (X && X.save) X.save(); }
    function lang() { var S = state(); return (S && S.lang) || document.documentElement.lang || 'en'; }
    function rtl() { var l = lang(); return l === 'ar' || l === 'ur'; }
    function txt(o) {
      var l = lang();
      if (o && o[l]) return o[l];
      var X = ax();
      return X && X.L ? X.L(o.ar, o.en) : (l === 'ar' ? o.ar : o.en);
    }
    function cmpVer(a, b) {
      var pa = String(a || '0').split('.').map(Number), pb = String(b || '0').split('.').map(Number);
      for (var i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0); }
      return 0;
    }
    function pageOf(route, params) {
      if (route === 'adhkar' && params && +params.c === 26) return 'post-prayer';
      if (route === 'dhikr' && params && params.t === 'adh') return 'adhkar';
      if (route === 'dhikr') return 'tasbih';
      return ROUTE2PAGE[route] || null;
    }
    function guideState() {
      var S = state(); if (!S) return null;
      if (!S.guide || S.guide.v !== 1 || typeof S.guide.seen !== 'object' || !S.guide.seen) {
        S.guide = { v: 1, seen: {}, snooze: {}, attempts: {} };
        migrate(S);
        save();
      }
      return S.guide;
    }
    function has(obj) { return !!obj && typeof obj === 'object' && Object.keys(obj).length > 0; }
    function migrate(S) {
      var g = S.guide, now = Date.now();
      var seed = function (id, ver, how) { if (GUIDE[id] && !g.seen[id]) g.seen[id] = { ver: ver, at: now, how: how || 'migrated' }; };
      if (S.coachSeen) seed('today', GUIDE.today.changedIn);
      if (S.accCheck && S.accCheck.later) g.snooze.accuracy = S.accCheck.later;
      if (S.accCheck && S.accCheck.done) seed('prayers', GUIDE.prayers.changedIn);
      /* real use signals only — defaults (page 1, tas.n 0, empty logs) prove nothing */
      var usedTrk = has(S.trk);
      var usedRead = (S.page > 1) || (S.pageW > 1) || !!S.last || (S.bm && S.bm.length > 0) ||
        (S.pos && ((S.pos.s > 1) || (S.pos.v > 1)));
      var usedAdhkar = (S.adTotal > 0) || (S.adDay && Object.values(S.adDay).some(function (v) { return +v > 0; }));
      var usedTasbih = !!((S.tas && (S.tas.n > 0 || S.tas.chain > 0 || has(S.tas.log))) ||
        (S.tasDay && Object.values(S.tasDay).some(function (v) { return +v > 0; })) ||
        (S.ist && S.ist.total > 0));
      var existing = !!(S.onboarded && (usedTrk || usedAdhkar || usedTasbih || usedRead));
      g.migrated = existing ? 1 : 0;
      if (!existing) return;
      /* seed from use signals so existing users are not re-taught everything;
         adhkar is seeded one version back so its changed banner re-teaches once */
      if (usedTrk) { seed('today', VER); seed('prayers', VER); }
      if (usedRead) { seed('quran', VER); seed('mushaf', VER); seed('mushaf-library', VER); }
      if (usedAdhkar) { seed('adhkar', '3.99.54'); seed('post-prayer', VER); }
      if (usedTasbih) seed('tasbih', VER);
      if (S.resume && S.resume.s >= 1) seed('listen', VER);
      seed('settings-help', VER);
    }
    function shouldShow(id) {
      var g = guideState(); if (!g || !GUIDE[id]) return false;
      var seen = g.seen[id];
      if (id === 'today' && state() && state().coachSeen) return false; /* the first tour already taught it */
      return !seen; /* owner ruling 2027-01-02: once after the app is installed, never again by itself */
    }
    function markSeen(id, how) {
      var g = guideState(); if (!g || !GUIDE[id]) return;
      g.seen[id] = { ver: GUIDE[id].changedIn, at: Date.now(), how: how || 'got-it' };
      if (id === 'today') { var S = state(); if (S) S.coachSeen = 1; }
      save(); quietChrome();
    }
    function sessionAutoUsed() { try { return sessionStorage.getItem('athar.guide.auto') === '1'; } catch (e) { return false; } }
    function sessionAutoMark() { try { sessionStorage.setItem('athar.guide.auto', '1'); } catch (e) {} }

    /* ---- yields: never compete with prayer moments ---- */
    function visible(el) { return !!el && el.isConnected && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
    function busy() {
      try {
        if (document.querySelector('.coach-dock')) return true;
        if (document.querySelector('#layer .sheet')) return true; /* prayer log / post-prayer offer / onboarding */
        var ap = document.getElementById('adhan-pop');
        if (ap && visible(ap) && ap.textContent.trim()) return true; /* adhan pop owns its window (incl. T-10) */
        if ([...document.querySelectorAll('audio,video')].some(function (m) { return !m.paused && !m.ended; })) return true;
        var snd = document.querySelector('#snd-main,#snd-panel,[data-sanad-open]');
        if (visible(snd)) return true; /* SANAD open/listening */
        if (document.querySelector('[data-as-btn][aria-pressed="true"]')) return true; /* mushaf autoscroll */
        if (document.body.classList.contains('fullr') && !document.querySelector('#app .scr')) return true;
        var pl = document.querySelector('[data-pg-loading]');
        if (pl && !pl.hidden && visible(pl)) return true; /* P2: never cover a mushaf page still loading */
        var pimg = document.querySelector('#app [data-pg] img[data-img]');
        if (pimg && !pimg.naturalWidth) return true; /* printed page not decoded yet */
      } catch (e) {}
      return false;
    }
    function nearPrayer() {
      /* T-10 on Today/Prayers: the adhan chip owns that space; defer guidance */
      try {
        var X = ax(); if (!X || !X.ptimes || !X.S || !X.S.loc) return false;
        var t = X.ptimes(new Date(), X.S.loc.lat, X.S.loc.lng);
        if (!t) return false;
        var now = Date.now();
        return Object.values(t).some(function (v) {
          var ms = v instanceof Date ? v.getTime() : (typeof v === 'number' ? v : NaN);
          return isFinite(ms) && ms - now > 0 && ms - now < 10 * 60 * 1000;
        });
      } catch (e) { return false; }
    }

    /* ---- docked overlay ---- */
    var dock = null, curId = null, curStep = 0, forced = false, lastFocus = null, leave = 0;
    /* it goes by itself after three seconds; a finger held on it keeps it, and each step has its own three seconds. Opened from Settings it stays until closed */
    function countdown() { clearTimeout(leave); if (dock && !forced) leave = setTimeout(function () { if (!dock) return; dock.classList.add('guide-out'); setTimeout(function () { close('auto'); }, 260); }, 3000); }
    function close(how) {
      if (!dock) return;
      clearTimeout(leave);
      var id = curId;
      dock.remove(); dock = null; curId = null;
      if (id && how) markSeen(id, how);
      if (lastFocus && lastFocus.isConnected) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
      lastFocus = null;
    }
    function draw() {
      if (!dock || !curId) return;
      var g = GUIDE[curId], steps = g.steps.slice(0, 3), s = steps[curStep];
      var whatsNew = g.whatsNew && curStep === steps.length - 1;
      dock.innerHTML =
        '<div class="guide-eyebrow">' + txt(whatsNew ? UI.whatsNew : UI.eyebrow) +
        ' · ' + (curStep + 1) + ' / ' + steps.length + '</div>' +
        '<h2>' + txt(g.title) + '</h2>' +
        '<p aria-live="polite">' + txt(s) + '</p>' +
        '<div class="guide-dots" aria-hidden="true">' + steps.map(function (_, j) {
          return '<i class="' + (j === curStep ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="guide-row">' +
        '<button type="button" class="btn s2" data-guide-skip>' + txt(UI.skip) + '</button>' +
        (curStep < steps.length - 1
          ? '<button type="button" class="btn" data-guide-next>' + txt(UI.next) + '</button>'
          : '<button type="button" class="btn" data-guide-done>' + txt(UI.done) + '</button>') +
        '</div>';
      var nx = dock.querySelector('[data-guide-next],[data-guide-done]');
      if (nx) { try { nx.focus({ preventScroll: true }); } catch (e) {} }
    }
    function show(id, force) {
      try {
        if (!GUIDE[id] || dock) return false;
        if (!force && !shouldShow(id)) return false;
        lastFocus = document.activeElement;
        curId = id; curStep = 0; forced = !!force;
        dock = document.createElement('section');
        dock.className = 'guide-dock';
        dock.dataset.guideDock = id;
        try { dock.dataset.guideRoute = (ax() && ax().cur && ax().cur.r) || ''; } catch (e) {}
        dock.setAttribute('role', 'dialog');
        dock.setAttribute('aria-modal', 'false');
        dock.setAttribute('aria-label', txt(GUIDE[id].title) + ' — ' + txt(UI.aria));
        dock.dir = rtl() ? 'rtl' : 'ltr';
        document.body.appendChild(dock);
        dock.addEventListener('click', function (e) {
          if (e.target.closest('[data-guide-skip]')) close('skip');
          else if (e.target.closest('[data-guide-done]')) close('got-it');
          else if (e.target.closest('[data-guide-next]')) { curStep++; draw(); countdown(); }
        });
        dock.addEventListener('pointerdown', function () { clearTimeout(leave); });
        ['pointerup', 'pointercancel'].forEach(function (n) { dock.addEventListener(n, countdown); });
        draw(); countdown(); if (!forced) markSeen(id, 'shown');
        try { var arc = document.querySelector('#app [data-qt-arc]'); if ((id === 'today' || id === 'prayers') && arc) arc.scrollIntoView({ block: 'center' }); } catch (e) {} /* P2: do not cover lanterns taught */
        return true;
      } catch (e) { dock = null; curId = null; return false; }
    }
    document.addEventListener('keydown', function (e) {
      if (dock && e.key === 'Escape') close('skip');
    });

    /* ---- trigger: first entry / changed page, one at a time, deferred not dismissed ---- */
    var timer = null, lastRouteKey = '';
    function maybeShow() {
      try {
        var X = ax(); if (!X || !X.cur || dock) return;
        var route = X.cur.r, params = X.cur.p || {};
        var id = pageOf(route, params);
        if (!id || !shouldShow(id)) return;
        var g = guideState();
        if (sessionAutoUsed()) return; /* one guide a visit for everyone, so a new person is not met by one on every page; the rest wait in Settings */
        if (busy()) { if ((maybeShow._r = (maybeShow._r || 0) + 1) <= 25) timer = setTimeout(maybeShow, 1200); return; } /* P2: re-queue until page decoded / sheet closes */
        maybeShow._r = 0;
        if ((id === 'today' || id === 'prayers') && nearPrayer()) return;
        if (id === 'today' && state() && !state().coachSeen && !has(state().trk)) return; /* coach tour teaches Today first */
        if (show(id, false)) sessionAutoMark();
      } catch (e) {}
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(maybeShow, 800);
    }
    function onRoute() {
      try {
        var X = ax(); if (!X || !X.cur) return;
        var key = X.cur.r + '|' + JSON.stringify(X.cur.p || {});
        if (dock && pageOf(X.cur.r, X.cur.p || {}) !== curId) {
          /* leaving mid-guide: interrupted, not dismissed; cap auto-restarts at 3 */
          var g = guideState(), id = curId;
          if (g && id && !forced) {
            g.attempts[id] = (g.attempts[id] || 0) + 1;
            if (g.attempts[id] >= 3) { markSeen(id, 'auto-cap'); }
            save();
          }
          close(null);
        }
        if (key !== lastRouteKey) { lastRouteKey = key; schedule(); }
        quietChrome();
      } catch (e) {}
    }

    /* ---- violation fixes: permanent Quick-tour chip + repeating adhkar banner ---- */
    function quietChrome() {
      try {
        document.querySelectorAll('[data-coach-open]').forEach(function (b) { b.style.display = 'none'; });
        var g = guideState();
        var adhkarSeen = g && g.seen.adhkar && cmpVer(GUIDE.adhkar.changedIn, g.seen.adhkar.ver) <= 0;
        document.querySelectorAll('.ts-door').forEach(function (b) {
          b.classList.toggle('guide-quiet-door', !!adhkarSeen);
        });
      } catch (e) {}
    }

    /* ---- Settings → Help: replay any guide + reset all ---- */
    function helpCard() {
      try {
        var X = ax(); if (!X || !X.cur || X.cur.r !== 'settings') return;
        var scr = document.querySelector('#app .scr');
        if (!scr || scr.querySelector('[data-guide-help]')) return;
        var anchor = scr.querySelector('[data-coach-settings]');
        var card = document.createElement('section');
        card.className = 'card'; card.dataset.guideHelp = '1';
        var g = guideState();
        var rows = Object.keys(GUIDE).map(function (id) {
          var seen = g && g.seen[id];
          var badge = !seen ? txt(UI.badgeNew)
            : cmpVer(GUIDE[id].changedIn, seen.ver) > 0 ? txt(UI.badgeChanged) + GUIDE[id].changedIn
            : txt(UI.badgeSeen);
          return '<button type="button" class="btn s2 guide-help-btn" data-guide-replay="' + id + '">' +
            txt(GUIDE[id].title) + ' <span class="note">· ' + badge + '</span></button>';
        }).join('');
        card.innerHTML = '<div class="eyebrow">' + txt(UI.helpTitle) + '</div>' +
          '<p class="note" style="line-height:1.6;margin:.5rem 0">' +
          txt(UI.helpNote) + '</p>' +
          '<div class="guide-help-grid">' + rows + '</div>' +
          '<button type="button" class="btn s2" data-guide-reset style="min-height:2.75rem;margin-top:.75rem">' +
          txt(UI.resetAll) + '</button>';
        if (anchor) anchor.after(card); else scr.appendChild(card);
        card.addEventListener('click', function (e) {
          var r = e.target.closest('[data-guide-replay]');
          if (r) { replay(r.dataset.guideReplay); return; }
          if (e.target.closest('[data-guide-reset]')) {
            var S = state(); if (!S) return;
            S.guide = { v: 1, seen: {}, snooze: {}, attempts: {}, migrated: 0 };
            save(); quietChrome();
            card.remove(); helpCard();
          }
        });
      } catch (e) {}
    }
    function replay(id) {
      try {
        var X = ax(); if (!X || !GUIDE[id]) return;
        var route = GUIDE[id].routes[0];
        if (id === 'post-prayer') { X.go('adhkar', { c: 26 }); }
        else if (id === 'adhkar') { X.go('dhikr', { t: 'adh' }); }
        else if (id === 'tasbih') { X.go('dhikr', { t: 'tas' }); }
        else if (route) { X.go(route, {}); }
        setTimeout(function () { close(null); show(id, true); }, 900);
      } catch (e) {}
    }

    function boot() {
      var X = ax();
      if (!X || !X.S || !X.cur) { setTimeout(boot, 300); return; }
      guideState();
      quietChrome(); helpCard(); schedule();
      window.addEventListener('hashchange', function () { setTimeout(onRoute, 60); });
      new MutationObserver(function () { onRoute(); helpCard(); quietChrome(); })
        .observe(document.getElementById('app'), { childList: true });
      setInterval(function () { onRoute(); }, 1500);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();

    window.__atharGuide = {
      version: VER, registry: GUIDE, shouldShow: shouldShow, show: show,
      replay: replay, markSeen: markSeen, pageOf: pageOf,
      reset: function () { var S = state(); if (S) { S.guide = { v: 1, seen: {}, snooze: {}, attempts: {}, migrated: 0 }; save(); } },
      seen: function () { var g = guideState(); return g ? g.seen : {}; }
    };
  } catch (e) { /* fail-silent */ }
})();
