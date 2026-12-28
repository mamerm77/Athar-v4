package app.athar.mobile;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import java.io.File;
import org.json.JSONArray;
import org.json.JSONObject;

/** The list of coming adhans, kept so it survives a restart of the phone. */
final class AdhanStore {
    private static final String PREFS = "athar_adhan";

    private AdhanStore() {}

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static File file(Context c, String slot) { return new File(c.getFilesDir(), "fajr".equals(slot) ? "adhan-fajr.bin" : "adhan.bin"); }

    static JSONArray items(Context c) {
        try { return new JSONArray(prefs(c).getString("items", "[]")); } catch (Exception e) { return new JSONArray(); }
    }

    static boolean exact(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
    }

    static void replace(Context c, JSONArray next) {
        JSONArray old = items(c);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        for (int i = 0; i < old.length(); i++) am.cancel(intent(c, old.optJSONObject(i)));
        prefs(c).edit().putString("items", next.toString()).apply();
        arm(c);
    }

    static void arm(Context c) {
        JSONArray a = items(c);
        long now = System.currentTimeMillis();
        for (int i = 0; i < a.length(); i++) { JSONObject o = a.optJSONObject(i); if (o != null && o.optLong("at") > now) set(c, o); }
    }

    static void set(Context c, JSONObject o) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pi = intent(c, o);
        long at = o.optLong("at");
        try {
            if (exact(c)) { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi); return; }
        } catch (SecurityException ignored) {}
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
    }

    private static PendingIntent intent(Context c, JSONObject o) {
        if (o == null) o = new JSONObject();
        Intent i = new Intent(c, AdhanReceiver.class).setAction("app.athar.mobile.ADHAN")
            .putExtra("id", o.optInt("id")).putExtra("at", o.optLong("at")).putExtra("title", o.optString("title")).putExtra("body", o.optString("body")).putExtra("slot", o.optString("slot")).putExtra("vol", (float) o.optDouble("vol", .8));
        return PendingIntent.getBroadcast(c, o.optInt("id"), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
