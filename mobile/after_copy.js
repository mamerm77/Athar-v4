/* Runs after `cap copy` / `cap sync`. Android's packager unpacks every *.gz asset and drops the ending, so ATHAR could not find it.
   They travel as *.gz.keep; RemotePacks.java hands them back under their real name. */
const fs = require('fs'), path = require('path'); if (process.env.CAPACITOR_PLATFORM_NAME && process.env.CAPACITOR_PLATFORM_NAME !== 'android') process.exit(0);
const root = path.join(__dirname, 'android/app/src/main/assets/public'); let n = 0;
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.gz$/.test(e.name)) { fs.renameSync(f, f + '.keep'); n++; } } };
if (fs.existsSync(root)) walk(root); console.log('kept', n, '.gz files');
