package app.athar.mobile;

import android.Manifest;
import android.app.NotificationManager;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.PowerManager;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.core.content.ContextCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/** What a phone browser gives ATHAR and an in-app WebView does not. The web side is mobile/native/athar-native.js. */
@CapacitorPlugin(name = "AtharNative", permissions = {
    @Permission(alias = "mic", strings = { Manifest.permission.RECORD_AUDIO }),
    @Permission(alias = "place", strings = { Manifest.permission.ACCESS_COARSE_LOCATION }),
    @Permission(alias = "files", strings = { Manifest.permission.WRITE_EXTERNAL_STORAGE })
})
public class AtharNativePlugin extends Plugin {
    private static AtharNativePlugin me;
    private SpeechRecognizer sr;
    private int gen = 0;

    @Override public void load() { me = this; }

    @Override
    protected void handleOnDestroy() {
        if (sr != null) { sr.destroy(); sr = null; }
        PlaybackService.close(getContext());
        if (me == this) me = null;
    }

    /* ── listening ── */
    @PluginMethod
    public void listen(PluginCall call) {
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) { call.reject("No speech service", "unavailable"); return; }
        if (getPermissionState("mic") != PermissionState.GRANTED) { requestPermissionForAlias("mic", call, "micDone"); return; }
        open(call);
    }

    @PermissionCallback
    private void micDone(PluginCall call) {
        if (getPermissionState("mic") == PermissionState.GRANTED) open(call); else call.reject("Microphone not allowed", "not_granted");
    }

    private void open(PluginCall call) {
        final String lang = call.getString("lang", "ar-SA");
        final boolean partial = Boolean.TRUE.equals(call.getBoolean("partial", true));
        final int max = call.getInt("max", 1);
        getActivity().runOnUiThread(() -> {
            try {
                if (sr != null) { sr.destroy(); sr = null; }
                final int g = ++gen;
                sr = SpeechRecognizer.createSpeechRecognizer(getContext());
                sr.setRecognitionListener(new RecognitionListener() {
                    private void say(String type, JSArray list, String error) { if (g != gen) return; JSObject o = new JSObject(); o.put("type", type); if (list != null) o.put("list", list); if (error != null) o.put("error", error); notifyListeners("listen", o); }
                    private JSArray list(Bundle b) {
                        JSArray a = new JSArray();
                        ArrayList<String> t = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        float[] c = b == null ? null : b.getFloatArray(SpeechRecognizer.CONFIDENCE_SCORES);
                        if (t != null) for (int i = 0; i < t.size(); i++) if (t.get(i) != null && !t.get(i).isEmpty()) { JSObject o = new JSObject(); o.put("t", t.get(i)); o.put("c", c != null && i < c.length && c[i] >= 0 ? c[i] : 0); a.put(o); }
                        return a;
                    }
                    @Override public void onReadyForSpeech(Bundle p) { say("ready", null, null); }
                    @Override public void onBeginningOfSpeech() { say("speech", null, null); }
                    @Override public void onRmsChanged(float v) {}
                    @Override public void onBufferReceived(byte[] b) {}
                    @Override public void onEndOfSpeech() {}
                    @Override public void onEvent(int t, Bundle p) {}
                    @Override public void onPartialResults(Bundle b) { say("partial", list(b), null); }
                    @Override public void onResults(Bundle b) { say("final", list(b), null); }
                    @Override public void onError(int e) {
                        String s;
                        switch (e) {
                            case SpeechRecognizer.ERROR_NO_MATCH: case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: s = "no-speech"; break;
                            case SpeechRecognizer.ERROR_NETWORK: case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: case SpeechRecognizer.ERROR_SERVER: s = "network"; break;
                            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: s = "not-allowed"; break;
                            case SpeechRecognizer.ERROR_AUDIO: s = "audio-capture"; break;
                            case 12: case 13: s = "language-not-supported"; break;
                            default: s = "aborted";
                        }
                        say("error", null, s);
                    }
                });
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                    .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                    .putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang).putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang)
                    .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, partial).putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, max)
                    .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getContext().getPackageName());
                sr.startListening(i);
                call.resolve();
            } catch (Exception e) { call.reject(String.valueOf(e.getMessage()), "audio"); }
        });
    }

    @PluginMethod
    public void listenStop(PluginCall call) {
        final boolean cancel = Boolean.TRUE.equals(call.getBoolean("cancel", false));
        getActivity().runOnUiThread(() -> { if (sr != null) { if (cancel) { gen++; sr.cancel(); } else sr.stopListening(); } call.resolve(); });
    }

    /* ── saving to Downloads ── */
    private static final class Out { OutputStream os; Uri uri; File file; String mime; }
    private final Map<Integer, Out> outs = new HashMap<>();
    private int outId = 0;

    @PluginMethod
    public void saveOpen(PluginCall call) {
        if (Build.VERSION.SDK_INT < 29 && getPermissionState("files") != PermissionState.GRANTED) { requestPermissionForAlias("files", call, "filesDone"); return; }
        begin(call);
    }

    @PermissionCallback
    private void filesDone(PluginCall call) {
        if (getPermissionState("files") == PermissionState.GRANTED) begin(call); else call.reject("Files not allowed", "not_granted");
    }

    private void begin(PluginCall call) {
        String name = call.getString("name", "athar");
        Out o = new Out();
        o.mime = call.getString("mime", "application/octet-stream");
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Downloads.DISPLAY_NAME, name); v.put(MediaStore.Downloads.MIME_TYPE, o.mime); v.put(MediaStore.Downloads.IS_PENDING, 1);
                ContentResolver r = getContext().getContentResolver();
                o.uri = r.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                o.os = r.openOutputStream(o.uri);
            } else {
                File d = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                d.mkdirs();
                int dot = name.lastIndexOf('.');
                String a = dot > 0 ? name.substring(0, dot) : name, z = dot > 0 ? name.substring(dot) : "";
                File f = new File(d, name);
                for (int i = 1; f.exists(); i++) f = new File(d, a + " (" + i + ")" + z);
                o.file = f;
                o.os = new FileOutputStream(f);
            }
            int id;
            synchronized (outs) { id = ++outId; outs.put(id, o); }
            JSObject ret = new JSObject();
            ret.put("id", id);
            call.resolve(ret);
        } catch (Exception e) { call.reject("Could not save: " + e.getMessage()); }
    }

    @PluginMethod
    public void saveChunk(PluginCall call) {
        Out o;
        synchronized (outs) { o = outs.get(call.getInt("id", 0)); }
        try { o.os.write(Base64.decode(call.getString("data", ""), Base64.DEFAULT)); call.resolve(); } catch (Exception e) { call.reject("Could not save: " + e.getMessage()); }
    }

    @PluginMethod
    public void saveClose(PluginCall call) {
        Out o;
        synchronized (outs) { o = outs.remove(call.getInt("id", 0)); }
        try {
            o.os.close();
            if (o.uri != null) { ContentValues v = new ContentValues(); v.put(MediaStore.Downloads.IS_PENDING, 0); getContext().getContentResolver().update(o.uri, v, null, null); }
            else MediaScannerConnection.scanFile(getContext(), new String[] { o.file.getAbsolutePath() }, new String[] { o.mime }, null);
            final String done = call.getString("done", "Saved");
            getActivity().runOnUiThread(() -> Toast.makeText(getContext(), done, Toast.LENGTH_SHORT).show());
            JSObject r = new JSObject();
            r.put("uri", o.uri != null ? o.uri.toString() : o.file.getAbsolutePath());
            call.resolve(r);
        } catch (Exception e) { call.reject("Could not save: " + e.getMessage()); }
    }

    /* ── screen and printing ── */
    @PluginMethod
    public void keepAwake(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> { if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); call.resolve(); });
    }

    @PluginMethod
    public void immersive(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            WindowInsetsControllerCompat w = WindowCompat.getInsetsController(getActivity().getWindow(), getActivity().getWindow().getDecorView());
            w.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            if (on) w.hide(WindowInsetsCompat.Type.systemBars()); else w.show(WindowInsetsCompat.Type.systemBars());
            call.resolve();
        });
    }

    private WebView paper;

    private void doPrint(WebView w, String name) {
        ((PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE)).print(name, w.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
    }

    @PluginMethod
    public void print(PluginCall call) {
        getActivity().runOnUiThread(() -> { try { doPrint(getBridge().getWebView(), call.getString("name", "أثر طيّب")); call.resolve(); } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); } });
    }

    @PluginMethod
    public void printHtml(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            paper = new WebView(getActivity());
            paper.setWebViewClient(new WebViewClient() { @Override public void onPageFinished(WebView v, String u) { try { doPrint(v, call.getString("name", "أثر طيّب")); call.resolve(); } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); } } });
            paper.loadDataWithBaseURL(null, call.getString("html", ""), "text/html", "utf-8", null);
        });
    }

    /* ── location, when the in-app browser cannot find it: the last place any provider knows, else one fresh reading ── */
    @PluginMethod
    public void place(PluginCall call) {
        if (getPermissionState("place") != PermissionState.GRANTED) { requestPermissionForAlias("place", call, "placeDone"); return; }
        find(call);
    }

    @PermissionCallback
    private void placeDone(PluginCall call) {
        if (getPermissionState("place") == PermissionState.GRANTED) find(call); else call.reject("Location not allowed", "not_granted");
    }

    private void tell(PluginCall call, android.location.Location l) {
        JSObject r = new JSObject();
        r.put("lat", l.getLatitude()); r.put("lng", l.getLongitude()); r.put("acc", l.getAccuracy()); r.put("at", l.getTime());
        call.resolve(r);
    }

    @android.annotation.SuppressLint("MissingPermission")
    private void find(PluginCall call) {
        final android.location.LocationManager lm = (android.location.LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
        android.location.Location best = null;
        final java.util.List<String> on = lm.getProviders(true);
        for (String p : on) { try { android.location.Location l = lm.getLastKnownLocation(p); if (l != null && (best == null || l.getTime() > best.getTime())) best = l; } catch (Exception ignored) {} }
        final android.location.Location old = best;
        if (old != null && System.currentTimeMillis() - old.getTime() < 30 * 60000L) { tell(call, old); return; }
        final boolean[] done = { false };
        final android.location.LocationListener ear = new android.location.LocationListener() {
            @Override public void onLocationChanged(android.location.Location l) { if (done[0]) return; done[0] = true; lm.removeUpdates(this); tell(call, l); }
            @Override public void onStatusChanged(String p, int s, Bundle b) {}
            @Override public void onProviderEnabled(String p) {}
            @Override public void onProviderDisabled(String p) {}
        };
        android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        for (String p : on) { try { lm.requestLocationUpdates(p, 0, 0, ear, android.os.Looper.getMainLooper()); } catch (Exception ignored) {} }
        h.postDelayed(() -> { if (done[0]) return; done[0] = true; lm.removeUpdates(ear); if (old != null) tell(call, old); else call.reject(on.isEmpty() || (on.size() == 1 && on.contains("passive")) ? "Location is off" : "No position", "none"); }, 20000);
    }

    /* ── playback controls ── */
    static void media(String action, double seek) {
        AtharNativePlugin p = me;
        if (p == null) return;
        JSObject o = new JSObject();
        o.put("action", action);
        if (seek >= 0) o.put("seekTime", seek);
        p.notifyListeners("media", o);
    }

    @PluginMethod
    public void media(PluginCall call) {
        Context c = getContext();
        String st = call.getString("state", "none");
        if ("none".equals(st)) { PlaybackService.close(c); call.resolve(); return; }
        Intent i = new Intent(c, PlaybackService.class).putExtra("playing", "playing".equals(st)).putExtra("title", call.getString("title", "ATHAR")).putExtra("artist", call.getString("artist", ""))
            .putExtra("next", Boolean.TRUE.equals(call.getBoolean("next", false))).putExtra("prev", Boolean.TRUE.equals(call.getBoolean("prev", false)))
            .putExtra("position", (long) (call.getData().optDouble("position", 0) * 1000)).putExtra("duration", (long) (call.getData().optDouble("duration", 0) * 1000)).putExtra("rate", (float) call.getData().optDouble("rate", 1));
        try { ContextCompat.startForegroundService(c, i); call.resolve(); } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); }
    }

    /* ── adhan ── */
    @PluginMethod
    public void adhanFile(PluginCall call) {
        File f = AdhanStore.file(getContext(), call.getString("slot", "adhan")), tmp = new File(f.getPath() + ".part");
        String data = call.getString("data", "");
        boolean end = Boolean.TRUE.equals(call.getBoolean("end", true));
        try {
            if (Boolean.TRUE.equals(call.getBoolean("start", true))) tmp.delete();
            if (!data.isEmpty()) try (FileOutputStream o = new FileOutputStream(tmp, true)) { o.write(Base64.decode(data, Base64.DEFAULT)); }
            if (end) { f.delete(); if (tmp.exists() && !tmp.renameTo(f)) throw new java.io.IOException("rename"); }
            call.resolve();
        } catch (Exception e) { call.reject("adhan file: " + e.getMessage()); }
    }

    @PluginMethod
    public void adhanSchedule(PluginCall call) {
        try {
            Context c = getContext();
            JSONArray items = call.getArray("items", new JSArray());
            AdhanStore.prefs(c).edit().putFloat("volume", (float) call.getData().optDouble("volume", .8)).putString("stop", call.getString("stop", "Stop")).putString("channel", call.getString("channel", "Adhan")).apply();
            if (Boolean.TRUE.equals(call.getBoolean("keep", false))) { for (int i = 0; i < items.length(); i++) { JSONObject o = items.getJSONObject(i); AdhanStore.set(c, o); } }
            else AdhanStore.replace(c, items);
            JSObject r = new JSObject();
            r.put("count", items.length());
            r.put("exact", AdhanStore.exact(c));
            call.resolve(r);
        } catch (Exception e) { call.reject("adhan: " + e.getMessage()); }
    }

    @PluginMethod
    public void adhanMute(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        AdhanStore.prefs(getContext()).edit().putBoolean("mute", on).apply();
        call.resolve();
    }

    /** For the phone check page: what this phone allows, and whether the last adhan really played. */
    @PluginMethod
    public void adhanState(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        r.put("exact", AdhanStore.exact(c));
        r.put("notifications", Build.VERSION.SDK_INT < 24 || ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).areNotificationsEnabled());
        r.put("batteryFree", ((PowerManager) c.getSystemService(Context.POWER_SERVICE)).isIgnoringBatteryOptimizations(c.getPackageName()));
        r.put("maker", Build.MANUFACTURER);
        r.put("count", AdhanStore.items(c).length());
        r.put("file", AdhanStore.file(c, "adhan").length());
        r.put("last", AdhanStore.prefs(c).getLong("last", 0));
        call.resolve(r);
    }

    @PluginMethod
    public void phoneSettings(PluginCall call) {
        Uri p = Uri.parse("package:" + getContext().getPackageName());
        String w = call.getString("page", "app");
        Intent i = "exact".equals(w) && Build.VERSION.SDK_INT >= 31 ? new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, p)
            : "battery".equals(w) ? new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS) : new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, p);
        try { getActivity().startActivity(i); call.resolve(); } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); }
    }
}
