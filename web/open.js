/* /ar/prayers/qibla, /en/mushaf/255, /quran: a plain address becomes the same place inside the app.
   The app's files are found from the top folder only, so a deep address must never load index.html itself. */
(function () { var p = location.pathname.replace(/\/+$/, '').split('/').filter(Boolean).map(function (x) { try { return encodeURIComponent(decodeURIComponent(x)); } catch (e) { return ''; } }).join('/'); location.replace('/' + location.search + (p ? '#/' + p : '')); })();
