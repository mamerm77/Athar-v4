(function () {
  try {
    var s = JSON.parse(localStorage.getItem('athar.v2') || '{}');
    var l = s && s.lang;
    if (!['ar', 'ur', 'id', 'en'].includes(l)) {
      var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
      l = ['ar', 'ur', 'id'].includes(n) ? n : 'en';
    }
    var d = document.documentElement;
    d.lang = l;
    d.dir = (l === 'ar' || l === 'ur') ? 'rtl' : 'ltr';
    /* 3.39.45: Urdu and Indonesian strings load only for those languages (about 630 KB that English and Arabic users skip) */
    if (l === 'ur' || l === 'id') document.write('<script src="lang-xl.js"><\/script>');
  } catch (e) {}
})();
