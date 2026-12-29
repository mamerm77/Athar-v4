/* Draws the praying figure for the Android home-screen widget from the same drawing the app uses, and writes the two layouts that play it.
   Needs rsvg-convert and cwebp (or Python with Pillow). Run: node mobile/make-widget-frames.js */
require('../web/prayer-figure.js'); const F = globalThis.ATHAR_FIGURE, fs = require('fs'), { execSync } = require('child_process'), R = __dirname + '/android/app/src/main/res/', T = require('os').tmpdir() + '/af'; fs.mkdirSync(T, { recursive: true });
const seq = [['stand', 6, 2], ['ruku', 5, 2], ['rise', 3, 3], ['sujud', 5, 2], ['sit', 4, 2], ['sujud', 5, 3]], seen = new Map(), order = [];
seq.forEach(([k, hold, mid], i) => { const n = seq[(i + 1) % seq.length][0]; const put = (key, p) => { if (!seen.has(key)) seen.set(key, { i: seen.size, p }); order.push(seen.get(key).i); };
  for (let j = 0; j < hold; j++) put(k, F.P[k]); for (let j = 1; j <= mid; j++) { const x = j / (mid + 1), e = x * x * (3 - 2 * x); const near = F.near; put([k, n].sort().join() + (k < n ? j : mid + 1 - j), F.P[k].map((a, q) => a + near(a, F.P[n][q]) * e)); } });
for (const who of ['man', 'woman']) { for (const { i, p } of seen.values()) { const s = `${T}/${who}${i}`; fs.writeFileSync(s + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="28 18 162 140" width="324" height="280">${F.draw(p, who)}</svg>`); execSync(`rsvg-convert ${s}.svg -o ${s}.png`); execSync(`python3 -c "from PIL import Image;Image.open('${s}.png').save('${R}drawable-nodpi/aw_${who}_${i}.webp',quality=86,method=6)"`); }
  const kids = order.map(i => `            <ImageView android:layout_width="match_parent" android:layout_height="match_parent" android:scaleType="fitEnd" android:importantForAccessibility="no" android:src="@drawable/aw_${who}_${i}" />`).join('\n');
  fs.writeFileSync(`${R}layout/aw_figure_${who}.xml`, `<?xml version="1.0" encoding="utf-8"?>
<!-- Written by mobile/make-widget-frames.js -->
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android" android:id="@+id/aw_root" android:layout_width="match_parent" android:layout_height="match_parent" android:background="@drawable/aw_green">
<ImageView android:id="@+id/aw_bg" android:layout_width="match_parent" android:layout_height="match_parent" android:scaleType="centerCrop" android:importantForAccessibility="no" android:visibility="gone" />
<LinearLayout android:layout_width="match_parent" android:layout_height="match_parent" android:orientation="horizontal" android:gravity="center_vertical" android:paddingStart="14dp" android:paddingEnd="6dp" android:paddingTop="8dp" android:paddingBottom="8dp">
    <LinearLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1" android:orientation="vertical" android:gravity="center_vertical">
        <TextView android:id="@+id/aw_small" style="@style/AwSmall" android:text="@string/aw_next" />
        <TextView android:id="@+id/aw_name" style="@style/AwBig" android:text="@string/aw_sample" />
        <Chronometer android:id="@+id/aw_left" style="@style/AwMid" />
        <TextView android:id="@+id/aw_done" style="@style/AwButton" android:layout_marginTop="6dp" android:visibility="gone" />
    </LinearLayout>
    <ViewFlipper android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1.05" android:autoStart="true" android:flipInterval="360" android:contentDescription="@string/aw_figure_d">
${kids}
    </ViewFlipper>
</LinearLayout>
</FrameLayout>
`); }
console.log(seen.size, 'pictures each,', order.length, 'steps');
