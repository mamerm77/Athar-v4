package app.athar.mobile;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.net.Uri;
import android.os.Build;
import android.os.SystemClock;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * ATHAR's interactive home-screen widgets: the moving prayer reminder, the five prayers, voluntary prayers, beads and khatmah.
 * A touch is written down here at once and shown at once; the app collects it (AtharWidgetPlugin.drain) the next time it opens.
 */
public abstract class AtharHome extends AppWidgetProvider {
    public static class Figure extends AtharHome { RemoteViews view(Context c, Data d) { return figure(c, d); } }
    public static class Five extends AtharHome { RemoteViews view(Context c, Data d) { return five(c, d); } }
    public static class Nafl extends AtharHome { RemoteViews view(Context c, Data d) { return nafl(c, d); } }
    public static class Beads extends AtharHome { RemoteViews view(Context c, Data d) { return beads(c, d); } }
    public static class Book extends AtharHome { RemoteViews view(Context c, Data d) { return book(c, d); } }
    static final AtharHome[] ALL = { new Figure(), new Five(), new Nafl(), new Beads(), new Book() };
    static final String TAP = "app.athar.mobile.WIDGET_TAP", TICK = "app.athar.mobile.WIDGET_TICK";
    private static final Object LOCK = new Object();

    abstract RemoteViews view(Context c, Data d);

    static String dayKey(long t) { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date(t)); }
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(AtharWidget.PREFS, Context.MODE_PRIVATE); }

    static class Data {
        final SharedPreferences p; final String day; final boolean rtl, woman; final long now = System.currentTimeMillis();
        JSONArray trk = new JSONArray(), nafl = new JSONArray(); int today;
        final List<Object[]> times = new ArrayList<>(); /* {name, time, key} without sunrise */
        Data(Context c) {
            p = prefs(c); day = dayKey(now); rtl = p.getBoolean("rtl", false); woman = "woman".equals(p.getString("who", "man"));
            boolean fresh = day.equals(p.getString("day", ""));
            try { nafl = new JSONArray(p.getString("nafl", "[]")); if (fresh) trk = new JSONArray(p.getString("trk", "[]")); else for (int i = 0; i < nafl.length(); i++) nafl.getJSONArray(i).put(2, 0); } catch (Exception e) { nafl = new JSONArray(); }
            today = fresh ? p.getInt("today", 0) : 0;
            try { JSONArray a = new JSONArray(p.getString("times", "[]")); for (int i = 0; i < a.length(); i++) { JSONArray e = a.getJSONArray(i); if (!"sunrise".equals(e.optString(2))) times.add(new Object[] { e.getString(0), e.getLong(1), e.optString(2) }); } } catch (Exception e) { times.clear(); }
        }
        String t(String ar, String en) { return rtl ? ar : en; }
        Object[] next() { for (Object[] x : times) if ((long) x[1] > now) return x; return null; }
        Object[] last() { Object[] r = null; for (Object[] x : times) if ((long) x[1] <= now && dayKey((long) x[1]).equals(day)) r = x; return r; }
        boolean done(String k) { for (int i = 0; i < trk.length(); i++) if (k.equals(trk.optString(i))) return true; return false; }
        void save() { p.edit().putString("day", day).putString("trk", trk.toString()).putString("nafl", nafl.toString()).putInt("today", today).commit(); }
        void mark(String k, boolean on) { JSONArray a = new JSONArray(); for (int i = 0; i < trk.length(); i++) if (!k.equals(trk.optString(i))) a.put(trk.optString(i)); if (on) a.put(k); trk = a; }
        void tick(String k, boolean on) throws Exception { for (int i = 0; i < nafl.length(); i++) if (k.equals(nafl.getJSONArray(i).getString(0))) nafl.getJSONArray(i).put(2, on ? 1 : 0); }
    }

    /** Prayer times read as the chosen city's clock shows them, like the app does. */
    static String hm(Context c, long t) { SimpleDateFormat f = new SimpleDateFormat("HH:mm", Locale.US); String z = prefs(c).getString("tz", ""); if (!z.isEmpty()) f.setTimeZone(java.util.TimeZone.getTimeZone(z)); return f.format(new Date(t)); }
    static PendingIntent tap(Context c, String what, String k) {
        Intent i = new Intent(c, Beads.class).setAction(TAP).setData(Uri.parse("athar://" + what + "/" + k));
        return PendingIntent.getBroadcast(c, 0, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
    static java.io.File bgFile(Context c, String id) { return new java.io.File(c.getFilesDir(), "aw_bg_" + id + ".jpg"); }
    static Bitmap bg(Context c, String id) { java.io.File f = bgFile(c, id); if (!f.exists()) return null; BitmapFactory.Options o = new BitmapFactory.Options(); o.inPreferredConfig = Bitmap.Config.RGB_565; return BitmapFactory.decodeFile(f.getPath(), o); }
    /** Lays the chosen background under the widget and gives its writing a colour that can be read on it. */
    static void dress(Context c, Data d, RemoteViews v, String id, int... text) {
        Look l = new Look(c, id); if (l.pic == null && !l.on) { v.setViewVisibility(R.id.aw_bg, View.GONE); return; }
        v.setViewVisibility(R.id.aw_bg, View.VISIBLE);
        if (l.pic != null) { v.setImageViewBitmap(R.id.aw_bg, l.pic); v.setInt(R.id.aw_bg, "setColorFilter", 0); } else { v.setImageViewResource(R.id.aw_bg, R.drawable.aw_plate); v.setInt(R.id.aw_bg, "setColorFilter", l.card); }
        for (int t : text) v.setTextColor(t, l.ink);
    }
    /** The colours of ATHAR's current look, or of the writing over a chosen picture. */
    static class Look {
        final Bitmap pic; final boolean on, light; int card, ink = 0xFFFFFFFF, ink2 = 0xDEFFFFFF, accent = 0xFFF2B648, onAccent = 0xFF15233A;
        Look(Context c, String id) {
            pic = bg(c, id); JSONObject o = null; try { o = new JSONObject(prefs(c).getString("look", "")); } catch (Exception e) { /* colourful cards */ }
            on = o != null; if (on) { card = col(o, "card", 0xFF18223E); accent = col(o, "accent", accent); onAccent = col(o, "on", onAccent); }
            if (pic != null) { light = prefs(c).getBoolean("bgLight_" + id, false); if (light) { ink = 0xFF1F2622; ink2 = 0xFF3A443E; } }
            else if (on) { ink = col(o, "ink", ink); ink2 = col(o, "ink2", ink2); light = android.graphics.Color.luminance(card) > .4f; } else light = false;
        }
        static int col(JSONObject o, String k, int d) { try { return android.graphics.Color.parseColor(o.getString(k)); } catch (Exception e) { return d; } }
        /** Older phones cannot recolour a shape in a widget; they keep ATHAR's gold. */
        boolean paint(RemoteViews v, int id, int shape) { v.setInt(id, "setBackgroundResource", shape); if (Build.VERSION.SDK_INT < 31) return false; v.setColorStateList(id, "setBackgroundTintList", android.content.res.ColorStateList.valueOf(accent)); return true; }
        void clear(RemoteViews v, int id, int shape) { v.setInt(id, "setBackgroundResource", shape); if (Build.VERSION.SDK_INT >= 31) v.setColorStateList(id, "setBackgroundTintList", null); }
        int over() { return Build.VERSION.SDK_INT < 31 ? 0xFF15233A : onAccent; }
    }
    static RemoteViews base(Context c, Data d, int layout, boolean opens) {
        RemoteViews v = new RemoteViews(c.getPackageName(), layout); v.setInt(R.id.aw_root, "setLayoutDirection", d.rtl ? View.LAYOUT_DIRECTION_RTL : View.LAYOUT_DIRECTION_LTR);
        if (opens) v.setOnClickPendingIntent(R.id.aw_root, PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        return v;
    }

    static RemoteViews figure(Context c, Data d) {
        RemoteViews v = base(c, d, d.woman ? R.layout.aw_figure_woman : R.layout.aw_figure_man, true); dress(c, d, v, "figure", R.id.aw_small, R.id.aw_name, R.id.aw_left); Object[] n = d.next(), l = d.last();
        v.setTextViewText(R.id.aw_small, n == null ? "ATHAR" : d.t("الصلاة القادمة", "Next prayer"));
        v.setTextViewText(R.id.aw_name, n == null ? d.t("افتح أثر واختر مدينتك", "Open ATHAR to set your city") : n[0] + " " + hm(c, (long) n[1]));
        { Look k = new Look(c, "figure"); if (k.on && k.pic == null) { v.setTextColor(R.id.aw_left, k.accent); v.setTextColor(R.id.aw_small, k.ink2); } }
        if (n == null) v.setViewVisibility(R.id.aw_left, View.GONE);
        else { v.setViewVisibility(R.id.aw_left, View.VISIBLE); v.setChronometer(R.id.aw_left, SystemClock.elapsedRealtime() + (long) n[1] - d.now, null, true); v.setChronometerCountDown(R.id.aw_left, true); }
        boolean ask = l != null && !d.done((String) l[2]); v.setViewVisibility(R.id.aw_done, ask ? View.VISIBLE : View.GONE);
        if (ask) { Look l2 = new Look(c, "figure"); if (l2.on) { l2.paint(v, R.id.aw_done, R.drawable.aw_btn); v.setTextColor(R.id.aw_done, l2.over()); } v.setTextViewText(R.id.aw_done, d.t("صلّيت ", "I prayed ") + l[0]); v.setOnClickPendingIntent(R.id.aw_done, tap(c, "m", l[2] + "/1")); }
        return v;
    }
    static final int[] P = { R.id.aw_p0, R.id.aw_p1, R.id.aw_p2, R.id.aw_p3, R.id.aw_p4 }, N = { R.id.aw_n0, R.id.aw_n1, R.id.aw_n2, R.id.aw_n3, R.id.aw_n4 }, C = { R.id.aw_c0, R.id.aw_c1, R.id.aw_c2, R.id.aw_c3, R.id.aw_c4 }, T = { R.id.aw_t0, R.id.aw_t1, R.id.aw_t2, R.id.aw_t3, R.id.aw_t4 };
    static RemoteViews five(Context c, Data d) {
        RemoteViews v = base(c, d, R.layout.aw_five, true); dress(c, d, v, "five", N); dress(c, d, v, "five", T); String[] K = { "fajr", "dhuhr", "asr", "maghrib", "isha" }, AR = { "الفجر", "الظهر", "العصر", "المغرب", "العشاء" }, EN = { "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha" }; Object[] n = d.next(); Look k = new Look(c, "five");
        for (int i = 0; i < 5; i++) { long at = 0; for (Object[] x : d.times) if (K[i].equals(x[2]) && dayKey((long) x[1]).equals(d.day)) at = (long) x[1]; if (at == 0) for (Object[] x : d.times) if (K[i].equals(x[2])) { at = (long) x[1]; break; } /* the city is already in tomorrow */ boolean on = d.done(K[i]), nx = n != null && at == (long) n[1];
            v.setTextViewText(N[i], d.t(AR[i], EN[i])); v.setTextViewText(T[i], at > 0 ? hm(c, at) : ""); v.setTextViewText(C[i], on ? "✓" : ""); if (k.on && (on || nx)) { k.paint(v, C[i], on ? R.drawable.aw_ring_on : R.drawable.aw_ring_next); v.setTextColor(C[i], k.over()); } else k.clear(v, C[i], on ? R.drawable.aw_ring_on : nx ? R.drawable.aw_ring_next : k.light ? R.drawable.aw_ring_l : R.drawable.aw_ring);
            v.setContentDescription(C[i], d.t(AR[i], EN[i]) + (on ? d.t("، صُلّيت", ", prayed") : d.t("، لم تُعلَّم", ", not marked"))); v.setOnClickPendingIntent(P[i], tap(c, "m", K[i] + "/" + (on ? 0 : 1))); }
        return v;
    }
    static final int[] X = { R.id.aw_x0, R.id.aw_x1, R.id.aw_x2, R.id.aw_x3, R.id.aw_x4, R.id.aw_x5, R.id.aw_x6, R.id.aw_x7 };
    static RemoteViews nafl(Context c, Data d) {
        RemoteViews v = base(c, d, R.layout.aw_nafl, true); dress(c, d, v, "nafl", R.id.aw_small, R.id.aw_name); int k = 0; Look q = new Look(c, "nafl"); boolean th = q.on && q.pic == null;
        v.setTextViewText(R.id.aw_name, d.t("النوافل", "Voluntary prayers"));
        for (int i = 0; i < 8; i++) { JSONArray e = d.nafl.optJSONArray(i); if (e == null) { v.setViewVisibility(X[i], View.INVISIBLE); continue; } boolean on = e.optInt(2) == 1; if (on) k++;
            v.setViewVisibility(X[i], View.VISIBLE); v.setTextViewText(X[i], (on ? "✓  " : "○  ") + e.optString(1)); if (th && on) { q.paint(v, X[i], R.drawable.aw_btn); v.setTextColor(X[i], q.over()); } else if (th) { q.clear(v, X[i], q.light ? R.drawable.aw_cell_l : R.drawable.aw_cell_d); v.setTextColor(X[i], q.ink); } else { q.clear(v, X[i], on ? R.drawable.aw_cell_on : R.drawable.aw_cell); v.setTextColor(X[i], 0xFF2F2110); } v.setOnClickPendingIntent(X[i], tap(c, "n", e.optString(0) + "/" + (on ? 0 : 1))); }
        v.setTextViewText(R.id.aw_small, d.nafl.length() == 0 ? d.t("افتح أثر مرة واحدة", "Open ATHAR once") : k + " / " + d.nafl.length());
        return v;
    }
    static RemoteViews beads(Context c, Data d) {
        RemoteViews v = base(c, d, R.layout.aw_beads, false); dress(c, d, v, "beads", R.id.aw_small, R.id.aw_b0, R.id.aw_b1); int n = d.today, on = n == 0 ? 0 : (n - 1) % 33 + 1; Bitmap b = Bitmap.createBitmap(300, 300, Bitmap.Config.ARGB_8888); Canvas g = new Canvas(b); Paint q = new Paint(Paint.ANTI_ALIAS_FLAG); Look k = new Look(c, "beads"); boolean th = k.on && k.pic == null; int full = th ? k.accent : 0xFF9A4A1C, empty = th ? (k.ink & 0xFFFFFF) | 0x40000000 : 0xFFDCC9A6;
        for (int i = 0; i < 33; i++) { double a = (i * 360.0 / 33 - 90) * Math.PI / 180; float x = (float) (150 + 134 * Math.cos(a)), y = (float) (150 + 134 * Math.sin(a)); q.setColor(i < on ? full : empty); g.drawCircle(x, y, 11.5f, q); q.setColor(th && i >= on ? 0x18FFFFFF : 0x70FFFFFF); g.drawCircle(x - 3.5f, y - 3.5f, 3.2f, q); }
        v.setImageViewBitmap(R.id.aw_ringpic, b); v.setTextViewText(n % 2 == 0 ? R.id.aw_b0 : R.id.aw_b1, String.valueOf(n)); v.setTextViewText(n % 2 == 0 ? R.id.aw_b1 : R.id.aw_b0, String.valueOf(Math.max(0, n - 1))); v.setDisplayedChild(R.id.aw_flip, n % 2);
        v.setTextViewText(R.id.aw_small, d.t("أستغفر الله", "Istighfar")); v.setContentDescription(R.id.aw_root, d.t("الاستغفار اليوم ", "Istighfar today ") + n + d.t("، المس لتزيد واحدًا", ", touch to add one")); v.setOnClickPendingIntent(R.id.aw_root, tap(c, "i", "1"));
        return v;
    }
    static RemoteViews book(Context c, Data d) {
        RemoteViews v = base(c, d, R.layout.aw_book, true); dress(c, d, v, "book", R.id.aw_small, R.id.aw_name, R.id.aw_line); int pg = Math.max(1, Math.min(604, d.p.getInt("page", 1))), goal = d.p.getInt("pageGoal", 0); boolean fresh = d.day.equals(d.p.getString("day", ""));
        v.setTextViewText(R.id.aw_small, d.t("الختمة", "Khatmah")); v.setTextViewText(R.id.aw_name, d.t("صفحة ", "Page ") + pg); v.setProgressBar(R.id.aw_bar, 604, pg, false); Look k = new Look(c, "book"); if (k.on && Build.VERSION.SDK_INT >= 31) { v.setColorStateList(R.id.aw_bar, "setProgressTintList", android.content.res.ColorStateList.valueOf(k.accent)); v.setColorStateList(R.id.aw_bar, "setProgressBackgroundTintList", android.content.res.ColorStateList.valueOf(k.ink)); }
        v.setTextViewText(R.id.aw_line, goal > 0 ? d.t("اليوم ", "Today ") + (fresh ? d.p.getInt("pages", 0) : 0) + " / " + goal : d.t("من 604", "of 604")); return v;
    }

    /** Draws every widget that is on the home screen, and wakes again just after the next prayer or midnight. */
    static void refresh(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c); Data d = new Data(c); boolean any = false;
        for (AtharHome w : ALL) { ComponentName cn = new ComponentName(c, w.getClass()); if (m.getAppWidgetIds(cn).length == 0) continue; any = true; try { m.updateAppWidget(cn, w.view(c, d)); } catch (Exception e) { android.util.Log.w("ATHAR", "widget", e); } }
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE); PendingIntent pi = PendingIntent.getBroadcast(c, 0, new Intent(c, Beads.class).setAction(TICK), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        if (!any) { am.cancel(pi); return; }
        java.util.Calendar mid = java.util.Calendar.getInstance(); mid.add(java.util.Calendar.DATE, 1); mid.set(java.util.Calendar.HOUR_OF_DAY, 0); mid.set(java.util.Calendar.MINUTE, 0); mid.set(java.util.Calendar.SECOND, 1);
        Object[] n = d.next(); long at = Math.min(mid.getTimeInMillis(), n == null ? Long.MAX_VALUE : (long) n[1] + 1000);
        try { if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExact(AlarmManager.RTC, at, pi); else am.set(AlarmManager.RTC, at, pi); } catch (Exception e) { am.set(AlarmManager.RTC, at, pi); }
    }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { refresh(c); }
    @Override public void onDeleted(Context c, int[] ids) { refresh(c); }
    @Override public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (TICK.equals(a)) { refresh(c); AtharWidget.refresh(c); return; }
        if (!TAP.equals(a) || i.getData() == null) { super.onReceive(c, i); return; }
        try { synchronized (LOCK) {
            Data d = new Data(c); String what = i.getData().getHost(); List<String> s = i.getData().getPathSegments(); SharedPreferences p = d.p;
            if ("i".equals(what)) { d.today++; JSONObject o = new JSONObject(p.getString("pIst", "{}")); o.put(d.day, o.optInt(d.day) + 1); p.edit().putString("pIst", o.toString()).commit(); }
            else { boolean on = "1".equals(s.get(1)); if ("m".equals(what)) d.mark(s.get(0), on); else d.tick(s.get(0), on); JSONArray o = new JSONArray(p.getString("ops", "[]")); o.put(new JSONObject().put("t", what).put("k", s.get(0)).put("on", on).put("day", d.day)); p.edit().putString("ops", o.toString()).commit(); }
            d.save();
        } } catch (Exception e) { android.util.Log.w("ATHAR", "widget touch", e); }
        refresh(c); if ("i".equals(i.getData().getHost())) AtharWidget.refresh(c);
    }

    /** Hands the touches to the app and forgets them. */
    static String[] take(Context c) { synchronized (LOCK) { SharedPreferences p = prefs(c); String[] r = { p.getString("pIst", "{}"), p.getString("ops", "[]") }; p.edit().remove("pIst").remove("ops").commit(); return r; } }
    /** Touches made between handing over and the app's answer stay on top of the app's figures. */
    static void reapply(Context c) { synchronized (LOCK) { try { Data d = new Data(c); d.today += new JSONObject(d.p.getString("pIst", "{}")).optInt(d.day); JSONArray o = new JSONArray(d.p.getString("ops", "[]")); for (int i = 0; i < o.length(); i++) { JSONObject e = o.getJSONObject(i); if (!d.day.equals(e.optString("day"))) continue; if ("m".equals(e.optString("t"))) d.mark(e.getString("k"), e.getBoolean("on")); else d.tick(e.getString("k"), e.getBoolean("on")); } d.save(); } catch (Exception e) { android.util.Log.w("ATHAR", "widget", e); } } }
    static Class<?> of(String id) { switch (id) { case "figure": return Figure.class; case "five": return Five.class; case "nafl": return Nafl.class; case "beads": return Beads.class; case "book": return Book.class; case "prayer": return AtharWidget.class; case "ayah": return AtharAyahWidget.class; default: return null; } }
}
