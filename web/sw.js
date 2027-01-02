// ATHAR v4 Service Worker — Hybrid caching (version below):
// - Precaches app shell on install for reliable offline first load
// - Cache-first for the precached shell/warm assets + heavy immutable
//   Mushaf/Tafsir chunks: a warm load transfers ~0 shell bytes. The shell
//   is versioned by CACHE_NAME, so EVERY deploy that changes shell assets
//   MUST bump the cache version (v282 -> v283 ...); the browser's sw.js
//   update check then installs the new shell, skipWaiting+claim apply it,
//   and the next load is fully on the new version.
// - Stale-while-revalidate for navigation/index.html only (~4 KB): cached
//   page paints instantly, fresh index is fetched in the background.
// - Network-first only for non-shell dynamic data (catalogues/JSON/API).
// - Bounds runtime cache size (FIFO eviction)
// - Activate deletes ONLY old athar-v4-{shell,runtime,warm}-vNNN caches.
//   Download/user caches (athar-qul-*, athar-audio-*, athar-mushaf-*,
//   athar-covers-*, athar-*-download*, anything else) are never wiped.
const CACHE_NAME = 'athar-v4-shell-v376';
const RUNTIME_CACHE = 'athar-v4-runtime-v376';
const WARM_CACHE = 'athar-v4-warm-v376';
const MAX_RUNTIME_ENTRIES = 200;
const PRESERVED_PREFIXES = ['athar-hisn-audio', 'athar-qul-', 'athar-audio-', 'athar-mushaf-', 'athar-irab-', 'athar-openiti-', 'athar-heritage-', 'athar-covers-'];

const CORE_ASSETS = [
  './',
  './index.html',
  './boot.js',
  './lazy-boot.js',
  './sw-register.js',
  './p1-fixes.js',
  './stress-fixes.js',
  './prayer-insights.js',
  './adhan-pop.js',
  './adhan-pop.css',
  './adhkar-add.js',
  './adhkar-add.css',
  './postprayer-tasbih.js',
  './postprayer-tasbih.css',
  './guidance.js',
  './quran-hub.js',
  './quran-hub.css',
  './today-state-map.js',
  './today-state-map.css',
  './welcome-plan.js',
  './welcome-plan.css',
  './guidance.css',
  './tools-hub.js',
  './page-menu.js',
  './riyad-media.css',
  './manifest.webmanifest',
  './widget-contract.js',
  './v2.css',
  './sidebar-pilot.css',
  './sidebar-pilot.js',
  './crystal-nav.css',
  './crystal-nav.js',
  './sanad-agent.css',
  './sanad-ref.js',
  './order.css',
  './calm.css',
  './order.js',
  './quran-nav.js',
  './mushaf-plus.js',
  './today-listen.js',
  './hints.js',
  './map.js',
  './unslop.css',
  './book-reader.css',
  './book-reader.js',
  './boot-lang.js',
  './tokens.css',
  './open.html',
  './open.js',
  './shell.js',
  './arabic-names.js',
  './arabic-only.js',
  './flow.js',
  './tajweed-paint.js',
  './near-mosques.js',
  './float-marks.js',
  './tajweed-step.js',
  './view-guard.js',
  './explore.js',
  './ui-type.css',
  './fonts/ui/ibm-plex-sans-arabic-arabic-400-normal.woff2',
  './fonts/ui/ibm-plex-sans-arabic-arabic-500-normal.woff2',
  './fonts/ui/ibm-plex-sans-arabic-arabic-600-normal.woff2',
  './picture-tiles.js',
  './picture-tiles.css',
  './nawafil.js',
  './nawafil.css',
  './adhkar-icons.js',
  './art-icons.js',
  './art-icons.css',
  './discover.js',
  './explore.css',
  './lessons.css',
  './float-marks.css',
  './qiraat-full.css',
  './prayer-figure.js',
  './living-widgets.js',
  './living-widgets.css',
  './covers.js',
  './sanad-voice.js',
  './hisn-audio.js',
  './menus.js',
  './competitor-plus.js',
  './azkar-plus.js',
  './ui-trial.css',
  './card-lang.css',
  './phase-a.css',
  './ui-libs.css',
  './phase-b.css',
  './phase-b.js',
  './phase-d.css',
  './phase-d.js',
  './phase-e.css',
  './phase-e.js',
  './ui-libs.js',
  './vendor/ui-libs.bundle.js',
  './ui-trial.js',
  './tasbih-center.js',
  './tasbih-simple.js',
  './sleep-timer.js',
  './listen-tools.js',
  './playlists.js',
  './listening.js', './reciters.js', './listen-log.js',
  './ux-simplicity.js',
  './quiet.js',
  './quiet.css',
  './uae-catalog.js',
  './competitor-v2.js',
  './gaps50-plus.js',
  './sanad-orb.js',
  './icons3d/icon-today.webp',
  './icons3d/icon-quran.webp',
  './icons3d/icon-prayers.webp',
  './icons3d/icon-athar.webp',
  './icons3d/icon-riyad.webp',
  './icons3d/icon-more.webp',
  './fonts-local.css',
  './fonts-arabic.css',
  './art/art.js',
  './env-sky.js',
  './misbaha-shapes.js',
  './lang-v2.js',
  './themes.js',
  './themes-noor.js',
  './themes-x.js',
  './share-scheduler.js',
  './app.js',
  './adhan.esm.min.js',
  './prayer-rules.json',
  './skies-layer.js',
  './icons/icon-192.png',
  './icons/icon-180.png'
];
const WARM_ASSETS = [
  /* Phase C: lazy-route assets warmed on good connections, loaded on demand otherwise (not in shell precache) */
  './qiraat.js',
  './yt-list.js',
  './lessons.js',
  './kids-world.js',
  './openiti-plus.js',
  './heritage.js',
  './majeed-index.js',
  './sanad-mind.js',
  './sanad-agent.js',
  './vendor/maplibre-gl.js',
  './vendor/maplibre-gl.css',
  './covers/q-all-1.webp',
  './covers/w2q-holy-quran-10-qiraat-dar-al-sahaba.webp',
  './covers/w2q-holy-quran-abu-al-harith-al-duri-an-al-kisai.webp',
  './covers/w2q-holy-quran-al-bazzi-an-ibn-kathir.webp',
  './covers/w2q-holy-quran-al-bazzi-qunbul-an-ibn-kathir.webp',
  './covers/w2q-holy-quran-al-duri-an-al-kisai.webp',
  './covers/w2q-holy-quran-al-susi-an-abi-amr.webp',
  './covers/w2q-holy-quran-hisham-ibn-dhakwan-an-ibn-amir.webp',
  './covers/w2q-holy-quran-ibn-wardan-ibn-jammaz-an-abi-jafar.webp',
  './covers/w2q-holy-quran-ishaq-idris-an-khalaf-al-ashir.webp',
  './covers/w2q-holy-quran-khalaf-khallad-an-hamzah.webp',
  './covers/w2q-holy-quran-qalun-an-nafi-tajweed-edition.webp',
  './covers/w2q-holy-quran-qalun-an-nafi.webp',
  './covers/w2q-holy-quran-ruwais-rawh-an-yaqub.webp',
  './covers/w2q-holy-quran-warsh-an-nafi.webp',
  './covers/w2q-juz-qad-samia.webp',
  './covers/w2q-juz-tabarak.webp',
  './covers/w2q-kuwait-mushaf.webp',
  './covers/w2q-qatar-mushaf.webp',
  './covers/w2q-quran-in-amharic.webp',
  './covers/w2q-quran-in-bengali.webp',
  './covers/w2q-quran-in-chinese.webp',
  './covers/w2q-quran-in-english-english.webp',
  './covers/w2q-quran-in-filipino-filipino.webp',
  './covers/w2q-quran-in-folani-fulfulde.webp',
  './covers/w2q-quran-in-french-fran-ais.webp',
  './covers/w2q-quran-in-german-deutsch.webp',
  './covers/w2q-quran-in-hindi.webp',
  './covers/w2q-quran-in-indonesian-bahasa-indonesia.webp',
  './covers/w2q-quran-in-italian-italiano.webp',
  './covers/w2q-quran-in-japanese.webp',
  './covers/w2q-quran-in-korean.webp',
  './covers/w2q-quran-in-malay-bahasa-melayu.webp',
  './covers/w2q-quran-in-mandariya-mandinka.webp',
  './covers/w2q-quran-in-nepali.webp',
  './covers/w2q-quran-in-persian.webp',
  './covers/w2q-quran-in-portuguese-portugu-s.webp',
  './covers/w2q-quran-in-russian.webp',
  './covers/w2q-quran-in-sawahili-kiswahili.webp',
  './covers/w2q-quran-in-spanish-espa-ol.webp',
  './covers/w2q-quran-in-swedish-svenska.webp',
  './covers/w2q-quran-in-thai.webp',
  './covers/w2q-quran-in-turkish-t-rk-e.webp',
  './covers/w2q-quran-in-urdu.webp',
  './covers/w2q-quran-in-vietnamese-ti-ng-vi-t.webp',
  './covers/w2q-shamarly-mushaf.webp',
  './covers/golden-1.webp',
  './covers/green-1.webp',
  './covers/majeed-1.webp',
  './covers/new-1.webp',
  './covers/tj-1.webp',
  './covers/reader-1.webp',
  './covers/shubah-1.webp',
  './covers/tajweed-1.webp',
  './covers/tayiba-1.webp',
  './covers/warsh-1.webp',
  './covers/warsh2-1.webp',
  './icons3d/r-account.webp',
  './icons3d/r-askq.webp',
  './icons3d/r-atrace.webp',
  './icons3d/r-badges.webp',
  './icons3d/r-bless.webp',
  './icons3d/r-boards.webp',
  './icons3d/r-calm.webp',
  './icons3d/r-car.webp',
  './icons3d/r-coach.webp',
  './icons3d/r-compare.webp',
  './icons3d/r-courses.webp',
  './icons3d/r-dawah.webp',
  './icons3d/r-dayinsp.webp',
  './icons3d/r-daytimes.webp',
  './icons3d/r-envsim.webp',
  './icons3d/r-fajrmap.webp',
  './icons3d/r-family.webp',
  './icons3d/r-fastcd.webp',
  './icons3d/r-fasting.webp',
  './icons3d/r-fawasil.webp',
  './icons3d/r-feedback.webp',
  './icons3d/r-fitr.webp',
  './icons3d/r-flow.webp',
  './icons3d/r-fonts.webp',
  './icons3d/r-galerts.webp',
  './icons3d/r-gallery.webp',
  './icons3d/r-gapp.webp',
  './icons3d/r-explore.webp',
  './icons3d/r-gaudio.webp',
  './icons3d/r-gbeads.webp',
  './icons3d/r-gdash.webp',
  './icons3d/r-gift.webp',
  './icons3d/r-gkhatmah.webp',
  './icons3d/r-gkids.webp',
  './icons3d/r-glib.webp',
  './icons3d/r-gmedia.webp',
  './icons3d/r-goals.webp',
  './icons3d/r-golden.webp',
  './icons3d/r-gqmap.webp',
  './icons3d/r-greet.webp',
  './icons3d/r-grove.webp',
  './icons3d/r-gsadaqa.webp',
  './icons3d/r-gstats.webp',
  './icons3d/r-gtools.webp',
  './icons3d/r-gw2q.webp',
  './icons3d/r-hadithbooks.webp',
  './icons3d/r-hajj.webp',
  './icons3d/r-halal.webp',
  './icons3d/r-halqa.webp',
  './icons3d/r-hconv.webp',
  './icons3d/r-heart.webp',
  './icons3d/r-heartdua.webp',
  './icons3d/r-hifzcomp.webp',
  './icons3d/r-history.webp',
  './icons3d/r-inspire.webp',
  './icons3d/r-irab.webp',
  './icons3d/r-itafsir.webp',
  './icons3d/r-journal.webp',
  './icons3d/r-khplans.webp',
  './icons3d/r-kids.webp',
  './icons3d/r-learnq.webp',
  './icons3d/r-legacy.webp',
  './icons3d/r-letter.webp',
  './icons3d/r-levels.webp',
  './icons3d/r-library.webp',
  './icons3d/r-madhab.webp',
  './icons3d/r-mistakes.webp',
  './icons3d/r-moods.webp',
  './icons3d/r-mushafs.webp',
  './icons3d/r-nafl.webp',
  './icons3d/r-names.webp',
  './icons3d/r-nightly.webp',
  './icons3d/r-notes.webp',
  './icons3d/r-pause.webp',
  './icons3d/r-place.webp',
  './icons3d/r-plan.webp',
  './icons3d/r-planner.webp',
  './icons3d/r-playlist.webp',
  './icons3d/r-prayers.webp',
  './icons3d/r-prayfor.webp',
  './icons3d/r-privacy.webp',
  './icons3d/r-profile.webp',
  './icons3d/r-qada.webp',
  './icons3d/r-qadasalah.webp',
  './icons3d/r-qaida.webp',
  './icons3d/r-qalign.webp',
  './icons3d/r-qiraat.webp',
  './icons3d/r-qlisten.webp',
  './icons3d/r-qmushafs.webp',
  './icons3d/r-qmutoon.webp',
  './icons3d/r-qpage.webp',
  './icons3d/r-qpath.webp',
  './icons3d/r-qread.webp',
  './icons3d/r-qsearch.webp',
  './icons3d/r-quests.webp',
  './icons3d/r-qullib.webp',
  './icons3d/r-rabbana.webp',
  './icons3d/r-race.webp',
  './icons3d/r-rakah.webp',
  './icons3d/r-rawi.webp',
  './icons3d/r-readprefs.webp',
  './icons3d/r-recall.webp',
  './icons3d/r-reels.webp',
  './icons3d/r-reflect.webp',
  './icons3d/r-reports.webp',
  './icons3d/r-review.webp',
  './icons3d/r-rhythm.webp',
  './icons3d/r-roots.webp',
  './icons3d/r-ruqyah.webp',
  './icons3d/r-sacred.webp',
  './icons3d/r-salahdua.webp',
  './icons3d/r-search.webp',
  './icons3d/r-seerah.webp',
  './icons3d/r-setupcheck.webp',
  './icons3d/r-stats.webp',
  './icons3d/r-stories.webp',
  './icons3d/r-stream.webp',
  './icons3d/r-studio.webp',
  './icons3d/r-sunnahs.webp',
  './icons3d/r-tafsir.webp',
  './icons3d/r-tajweed.webp',
  './icons3d/r-takbir.webp',
  './icons3d/r-tayiba.webp',
  './icons3d/r-tguide.webp',
  './icons3d/r-tinygoal.webp',
  './icons3d/r-topics.webp',
  './icons3d/r-walk.webp',
  './icons3d/r-watch.webp',
  './icons3d/r-wbw.webp',
  './icons3d/r-widgets.webp',
  './icons3d/r-wordbank.webp',
  './icons3d/icon-quran-3d.webp',
  './icons3d/icon-prayers-3d.webp',
  './icons3d/icon-adhkar-3d.webp',
  './icons3d/icon-qibla-3d.webp',
  './icons3d/icon-tasbih-3d.webp',
  './icons3d/icon-dua-hisn-3d.webp',
  './icons3d/icon-khatmah-3d.webp',
  './icons3d/icon-hifz-3d.webp',
  './icons3d/icon-listen-3d.webp',
  './icons3d/icon-mushaf-3d.webp',
  './icons3d/icon-calendar-hijri-3d.webp',
  './icons3d/icon-mosques-3d.webp',
  './icons3d/icon-ramadan-3d.webp',
  './icons3d/icon-zakat-3d.webp',
  './icons3d/icon-library-3d.webp',
  './icons3d/icon-hadith-3d.webp',
  './icons3d/icon-riyad-3d.webp',
  './icons3d/icon-guide-sanad-3d.webp',
  './icons3d/icon-widgets-3d.webp',
  './icons3d/icon-settings-3d.webp',
  './icons3d/icon-quick-tools-3d.webp',
  './waqf.js',
  './vendor/tz-lookup.js',
  './riyad-social.js',
  './hifz-studio.js',
  './qul/similar.json',
  './muslim-tools.js',
  './muslim-plus.js',
  './art/env/cloud1.webp',
  './art/env/cloud2.webp',
  './art/env/cloud3.webp',
  './art/env/cloud4.webp',
  './art/env/i-adhkar.webp',
  './art/env/i-calendar.webp',
  './art/env/i-daytimes.webp',
  './art/env/i-dua.webp',
  './art/env/i-hadith.webp',
  './art/env/i-khatmah.webp',
  './art/env/i-listen.webp',
  './art/env/i-memorise.webp',
  './art/env/i-mosques.webp',
  './art/env/i-prayer.webp',
  './art/env/i-qibla.webp',
  './art/env/i-qiyam.webp',
  './art/env/i-quran.webp',
  './art/env/i-ramadan.webp',
  './art/env/i-reminders.webp',
  './art/env/i-ruqyah.webp',
  './art/env/i-settings.webp',
  './art/env/i-stats.webp',
  './art/env/i-sunnah.webp',
  './art/env/i-tasbih.webp',
  './art/env/i-times.webp',
  './art/env/i-tracker.webp',
  './art/env/i-wudu.webp',
  './art/env/i-zakat.webp',
  './art/env/m02.webp',
  './art/env/m02-l.webp',
  './art/env/m19.webp',
  './art/env/m19-l.webp',
  './packs/hafs-printed/geom.json?v=2',
  './packs/hafs-tajweed/geom.json',
  './mushaf-meta.js',
  './quran-data.js',
  './hisn-data.js',
  './hisn-extra.js',
  './kids-stories.js',
  './qul/roots.json',
  './art/dusk01.webp',
  './art/dusk02.webp',
  './art/dusk03.webp',
  './art/dusk04.webp',
  './art/dusk05.webp',
  './art/dusk06.webp',
  './art/dusk07.webp',
  './art/dusk08.webp',
  './art/m01.webp',
  './art/m02.webp',
  './art/m03.webp',
  './art/m04.webp',
  './art/m05.webp',
  './art/m06.webp',
  './art/m07.webp',
  './art/m08.webp',
  './art/m09.webp',
  './art/m10.webp',
  './art/m11.webp',
  './art/m12.webp',
  './art/m13.webp',
  './art/m14.webp',
  './art/m15.webp',
  './art/m16.webp',
  './art/m17.webp',
  './art/m18.webp',
  './art/m19.webp',
  './art/m20.webp',
  './art/m21.webp',
  './art/m22.webp',
  './art/m23.webp',
  './art/m24.webp',
  './art/m25.webp',
  './art/m26.webp',
  './art/m27.webp',
  './art/m28.webp',
  './art/m29.webp',
  './art/m30.webp',
  './art/m31.webp',
  './art/m32.webp',
  './art/m33.webp',
  './art/m34.webp',
  './art/m35.webp',
  './art/mosque-starry.webp',
  './art/mosque-city-night.webp',
  './art/mosque-silhouette.webp',
  './art/ramadan-moon.webp',
  './lang-xl.js',
  './chunk-create.js',
  './chunk-people.js',
  './chunk-plans.js',
  './chunk-golden.js',
  './chunk-qtools.js',
  './chunk-misc.js',
  './irab.js'
];
const SHELL_ASSETS = CORE_ASSETS;
// Pathnames served cache-first: everything precached or warmed. These are
// versioned together with CACHE_NAME/WARM_CACHE, never revalidated per load.
const SHELL_PATHS = new Set(
  CORE_ASSETS.concat(WARM_ASSETS).map((u) => new URL(u, self.location.href).pathname)
);

// Only our own previous versioned caches may ever be deleted on activate.
// Anything else — download caches, preserved prefixes, future user caches,
// other apps on the origin — is left untouched.
function isOldVersionedCache(key) {
  return (
    key !== CACHE_NAME &&
    key !== RUNTIME_CACHE &&
    key !== WARM_CACHE &&
    /^athar-v4-(shell|runtime|warm)-v\d+$/.test(key) &&
    !PRESERVED_PREFIXES.some((p) => key.startsWith(p)) &&
    !key.includes('-download')
  );
}

async function matchShell(request) {
  for (const name of [CACHE_NAME, WARM_CACHE, RUNTIME_CACHE]) {
    if (!(await caches.has(name))) continue;
    const hit = await (await caches.open(name)).match(request);
    if (hit) return hit;
  }
  // Last resort: download/preserved caches (e.g. a downloaded Mushaf pack
  // page) so offline copies the user paid bytes for still serve.
  return caches.match(request);
}

function isImmutableAsset(pathname) {
  return (
    pathname.includes('/mushaf/') ||
    pathname.includes('/mushaf-warsh/') ||
    pathname.includes('/packs/hafs-printed/') ||
    pathname.includes('/packs/hafs-lines/') ||
    pathname.includes('/packs/hafs-tajweed/') ||
    pathname.includes('/packs/warsh-printed/') ||
    pathname.includes('/icons/') ||
    pathname.includes('/icons3d/') ||
    pathname.includes('/fonts/') ||
    (pathname.includes('/art/') && pathname.endsWith('.webp')) ||
    /\/chunk-.*\.js$/.test(pathname) ||
    /\/tafsir-.*\.js$/.test(pathname) ||
    /\/quran-data\.js$/.test(pathname) ||
    /\/hisn-(data|extra)\.js$/.test(pathname)
  );
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const toDelete = keys.slice(0, keys.length - maxEntries);
  await Promise.all(toDelete.map((req) => cache.delete(req)));
}

async function putRuntime(request, response) {
  const cache = await caches.open(RUNTIME_CACHE);
  await cache.put(request, response);
  await trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(SHELL_ASSETS.map(async (url) => {
        try { await cache.add(new Request(url, { cache: 'reload' })); }
        catch (_) { await cache.add(url); }
      })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Pages from before v291 cannot move to a new version by themselves, so they are reopened once here.
    const early = (await caches.keys().catch(() => [])).some((k) => { const m = /^athar-v4-shell-v(\d+)$/.exec(k); return m && +m[1] < 291; });
    try {
      // Carry warm assets (covers/icons/art) forward locally — no network —
      // before the old warm cache is deleted below.
      const keys = await caches.keys();
      const oldWarm = keys.filter((k) => /^athar-v4-warm-v\d+$/.test(k) && k !== WARM_CACHE);
      if (oldWarm.length) {
        const target = await caches.open(WARM_CACHE);
        for (const name of oldWarm) {
          const source = await caches.open(name);
          for (const req of await source.keys()) {
            if (await target.match(req)) continue;
            const res = await source.match(req);
            if (res) await target.put(req, res);
          }
        }
      }
      await Promise.all(
        (await caches.keys()).filter(isOldVersionedCache).map((k) => caches.delete(k))
      );
    } catch (_) { /* never let cache housekeeping block activation */ }
    await self.clients.claim();
    if (early) for (const c of await self.clients.matchAll({ type: 'window' })) { try { c.navigate(c.url).catch(() => {}); } catch (_) {} }
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/__net') return; // the installed app's own large downloads
  if (url.pathname.startsWith('/m2q/')) return; // printed mushafs on their way to the person's own storage
  // Pictures of videos are kept on the device after the first look (newest 400), so they open at once and without a connection.
  if (url.pathname === '/api/yt' && url.searchParams.get('img')) {
    event.respondWith((async () => {
      const c = await caches.open('athar-video-pictures'), hit = await c.match(event.request);
      if (hit) return hit;
      const r = await fetch(event.request);
      if (r.ok) event.waitUntil(c.put(event.request, r.clone()).then(async () => { const k = await c.keys(); if (k.length > 400) await Promise.all(k.slice(0, k.length - 400).map((x) => c.delete(x))); }).catch(() => {}));
      return r;
    })());
    return;
  }
  if (url.pathname.startsWith('/api/')) return; // community data is never kept in the offline cache

  if (event.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html')) {
    // Stale-while-revalidate for the page itself: serve the precached index
    // instantly, refresh it in the background for the next load. Updates
    // still arrive via the sw.js update check + versioned shell precache.
    /* any other address is only a signpost (open.html) to a place inside the app; it is never kept as the app's own page */
    if (event.request.mode === 'navigate' && !/^\/(index\.html)?$/.test(url.pathname.slice(new URL('./', self.location.href).pathname.length - 1))) { event.respondWith((async () => (/\.\w+$/.test(url.pathname) ? null : await matchShell(new Request('./open.html'))) || fetch(event.request).catch(() => new Response('', { status: 503 })))()); return; }
    event.respondWith((async () => {
      const cached = await matchShell(new Request('./index.html', { headers: event.request.headers }));
      const network = fetch(event.request)
        .then(async (response) => {
          if (response.ok && !response.redirected) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put('./index.html', response.clone());
          }
          return response;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      return (await network) || new Response('', { status: 503, statusText: 'Offline' });
    })());
    return;
  }

  if (SHELL_PATHS.has(url.pathname) || isImmutableAsset(url.pathname)) {
    // Cache-first for the versioned shell/warm assets and heavy Mushaf SVG
    // chunks, fonts, icons & Tafsir. A miss (e.g. precache failed for one
    // asset) falls through to network once and is kept in runtime.
    event.respondWith(
      matchShell(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              event.waitUntil(putRuntime(event.request, copy));
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Network-first for non-shell dynamic data only (catalogues/JSON)
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok && !/\/(openiti|heritage)-catalogue\.json$/.test(url.pathname)) {
          const copy = response.clone();
          event.waitUntil(putRuntime(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return new Response('', { status: 503, statusText: 'Offline' });
        })
      )
  );
});

self.addEventListener('message', event => {
  if (!event.data || event.data.type !== 'athar-warm') return;
  // v282: never silently fill the ~12.9 MB warm cache on a metered
  // connection. sw-register.js already gates Save-Data/2g before asking;
  // this is the second lock, and it also covers 3g. The shell precache
  // (CORE) is unaffected, and every warm asset still loads on demand.
  try {
    const c = self.navigator && self.navigator.connection;
    if (c && (c.saveData || /^(slow-2g|2g|3g)$/.test(c.effectiveType || ''))) return;
  } catch (e) {}
  event.waitUntil((async () => {
    const cache = await caches.open(WARM_CACHE);
    for (let i = 0; i < WARM_ASSETS.length; i += 6) {
      const batch = WARM_ASSETS.slice(i, i + 6);
      await Promise.allSettled(batch.map(async u => {
        const existing = await cache.match(u); if (existing) return;
        const r = await fetch(u); if (r && r.ok) await cache.put(u, r);
      }));
    }
  })());
});
