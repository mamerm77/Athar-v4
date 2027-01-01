package app.athar.mobile;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Receives today's figures from the web app and refreshes the home-screen widget. */
@CapacitorPlugin(name = "AtharWidget")
public class AtharWidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        Context ctx = getContext();
        ctx.getSharedPreferences(AtharWidget.PREFS, Context.MODE_PRIVATE).edit()
            .putInt("today", call.getInt("today", 0))
            .putInt("goal", call.getInt("goal", 0))
            .putString("title", call.getString("title", "أثر طيّب"))
            .putString("line", call.getString("line", ""))
            .putString("next", call.getString("next", ""))
            .putString("times", call.getString("times", "[]"))
            .putBoolean("rtl", Boolean.TRUE.equals(call.getBoolean("rtl", false)))
            .putString("city", call.getString("city", ""))
            .putString("hijri", call.getString("hijri", ""))
            .putInt("dhikr", call.getInt("dhikr", 0))
            .putInt("khatmah", call.getInt("khatmah", -1))
            .putInt("pages", call.getInt("pages", 0))
            .putInt("pageGoal", call.getInt("pageGoal", 0))
            .putString("ayah", call.getString("ayah", ""))
            .putString("ayahRef", call.getString("ayahRef", ""))
            .putString("look", call.getString("look", ""))
            .putString("tz", call.getString("tz", ""))
            .putString("day", call.getString("day", ""))
            .putString("trk", call.getString("trk", "[]"))
            .putString("nafl", call.getString("nafl", "[]"))
            .putString("who", call.getString("who", "man"))
            .putInt("page", call.getInt("page", 1))
            .commit();
        AtharHome.reapply(ctx);
        AtharHome.refresh(ctx);
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, AtharWidget.class));
        AtharWidget.refresh(ctx);
        AtharAyahWidget.refresh(ctx);
        JSObject ret = new JSObject();
        ret.put("widgets", ids.length);
        call.resolve(ret);
    }

    /** Back in front: the app collects what was touched on the home screen. */
    @Override protected void handleOnResume() { super.handleOnResume(); getBridge().triggerWindowJSEvent("atharwidgetresume"); }

    /** What was counted or marked on the home screen since the app last looked. */
    @PluginMethod
    public void drain(PluginCall call) { String[] r = AtharHome.take(getContext()); JSObject o = new JSObject(); o.put("ist", r[0]); o.put("ops", r[1]); call.resolve(o); }

    /** Asks the phone to put a widget on its home screen; the person agrees in the phone's own window. */
    @PluginMethod
    public void pin(PluginCall call) {
        Class<?> k = AtharHome.of(call.getString("id", "")); AppWidgetManager m = AppWidgetManager.getInstance(getContext());
        boolean asked = k != null && Build.VERSION.SDK_INT >= 26 && m.isRequestPinAppWidgetSupported() && m.requestPinAppWidget(new ComponentName(getContext(), k), null, null);
        JSObject o = new JSObject(); o.put("asked", asked); call.resolve(o);
    }

    /** The background chosen for one widget: a finished picture, or nothing for the original look. */
    @PluginMethod
    public void background(PluginCall call) {
        Context ctx = getContext(); String id = call.getString("id", ""), img = call.getString("img", ""); if (AtharHome.of(id) == null) { call.reject("unknown widget"); return; }
        try { java.io.File f = AtharHome.bgFile(ctx, id); if (img.isEmpty()) f.delete(); else try (java.io.FileOutputStream o = new java.io.FileOutputStream(f)) { o.write(android.util.Base64.decode(img, android.util.Base64.DEFAULT)); }
            AtharHome.prefs(ctx).edit().putBoolean("bgLight_" + id, Boolean.TRUE.equals(call.getBoolean("light", false))).commit(); AtharHome.refresh(ctx); AtharWidget.refresh(ctx); AtharAyahWidget.refresh(ctx); call.resolve();
        } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); }
    }

    /** Which widgets are on the home screen now. */
    @PluginMethod
    public void installed(PluginCall call) {
        AppWidgetManager m = AppWidgetManager.getInstance(getContext()); JSObject o = new JSObject();
        for (String k : new String[] { "figure", "five", "nafl", "beads", "book", "prayer", "ayah" }) o.put(k, m.getAppWidgetIds(new ComponentName(getContext(), AtharHome.of(k))).length);
        call.resolve(o);
    }

    /** Pinned next-prayer countdown in the notification shade and on the lock screen (opt-in from Settings). */
    @PluginMethod
    public void countdown(PluginCall call) {
        Context ctx = getContext();
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (!Boolean.TRUE.equals(call.getBoolean("on", false))) { nm.cancel(4711); call.resolve(); return; }
        long at = call.getLong("at", 0L);
        if (at <= System.currentTimeMillis()) { nm.cancel(4711); call.resolve(); return; }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("athar_countdown", "Next prayer countdown", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false); ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC); nm.createNotificationChannel(ch);
        }
        Intent open = ctx.getPackageManager().getLaunchIntentForPackage(ctx.getPackageName());
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(ctx, "athar_countdown") : new Notification.Builder(ctx);
        b.setSmallIcon(ctx.getApplicationInfo().icon).setContentTitle(call.getString("title", "أثر طيّب"))
         .setContentText(call.getString("text", "")).setOngoing(true).setOnlyAlertOnce(true).setShowWhen(true)
         .setWhen(at).setUsesChronometer(true).setContentIntent(pi).setVisibility(Notification.VISIBILITY_PUBLIC);
        if (Build.VERSION.SDK_INT >= 24) b.setChronometerCountDown(true);
        if (Build.VERSION.SDK_INT >= 26) b.setTimeoutAfter(at - System.currentTimeMillis() + 60000);
        nm.notify(4711, b.build());
        call.resolve();
    }
}
