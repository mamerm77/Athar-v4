/* Urdu and Indonesian words load only for those languages (about 630 KB), after the first picture of the app is on the screen */
if (window.ATHAR_XL) document.write('<script src="lang-xl.js"><\/script>');
/* P1 payload: Arabic label data only for Arabic, ur/id strings only for ur/id.
   Both stay in the service-worker precache, so offline is unchanged. */
if (document.documentElement.lang === 'ar') document.write('<script src="arabic-names.js"><\/script>');
if (window.ATHAR_XL) document.write('<script src="lang-v2.js"><\/script>');
