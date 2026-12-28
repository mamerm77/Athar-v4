package app.athar.mobile;

import android.content.Context;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import org.json.JSONObject;

/**
 * Large mushafs and books are not inside the install file. When ATHAR asks for one, it is fetched from ATHAR's own site
 * and handed over only if its fingerprint matches the one recorded when this version was built, so the text and page
 * drawings are byte for byte the reviewed ones. ATHAR's own code keeps it for offline use, exactly as on the web.
 */
final class RemotePacks {
    private static Map<String, String> sums;
    private static String[] bases = new String[0];

    private RemotePacks() {}

    private static synchronized void load(Context ctx) {
        if (sums != null) return;
        Map<String, String> m = new HashMap<>();
        try (InputStream in = ctx.getAssets().open("public/remote-packs.json")) {
            JSONObject o = new JSONObject(new String(read(in), "UTF-8")), f = o.getJSONObject("files");
            java.util.Iterator<String> it = f.keys();
            while (it.hasNext()) { String k = it.next(); m.put(k, f.getString(k)); }
            org.json.JSONArray b = o.getJSONArray("bases");
            bases = new String[b.length()];
            for (int i = 0; i < bases.length; i++) bases[i] = b.getString(i);
        } catch (Exception e) { android.util.Log.e("ATHAR", "remote packs", e); }
        sums = m;
    }

    static WebResourceResponse serve(Context ctx, WebResourceRequest req) {
        Uri u = req.getUrl();
        if (u == null || !"localhost".equals(u.getHost()) || u.getPath() == null || !"GET".equalsIgnoreCase(req.getMethod())) return null;
        load(ctx);
        String path = u.getPath().replaceAll("^/+", ""), want = sums.get(path);
        if (want == null && path.endsWith(".gz")) {
            try { return answer(200, "OK", "application/octet-stream", read(ctx.getAssets().open("public/" + path + ".keep"))); } catch (java.io.IOException e) { return null; }
        }
        if (want == null) return null;
        for (String base : bases) {
            try {
                byte[] b = get(base + Uri.encode(path, "/"));
                if (b != null && want.equals(sha(b))) return answer(200, "OK", type(path), b);
            } catch (Exception e) { android.util.Log.w("ATHAR", "pack " + path + ": " + e); }
        }
        return answer(503, "Unavailable", "text/plain", new byte[0]);
    }

    private static WebResourceResponse answer(int code, String reason, String mime, byte[] body) {
        boolean text = mime.startsWith("text/") || mime.contains("json") || mime.contains("javascript") || mime.contains("svg");
        return new WebResourceResponse(mime, text ? "utf-8" : null, code, reason, Collections.singletonMap("Cache-Control", "no-cache"), new ByteArrayInputStream(body));
    }

    private static byte[] get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        try {
            if (c.getResponseCode() != 200) return null;
            try (InputStream in = c.getInputStream()) { return read(in); }
        } finally { c.disconnect(); }
    }

    private static byte[] read(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[65536];
        int n;
        while ((n = in.read(b)) > 0) o.write(b, 0, n);
        return o.toByteArray();
    }

    private static String sha(byte[] b) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format(Locale.ROOT, "%02x", x));
        return s.toString();
    }

    private static String type(String p) {
        String e = p.substring(p.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        switch (e) {
            case "json": return "application/json";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "svg": return "image/svg+xml";
            case "webp": return "image/webp";
            case "png": return "image/png";
            case "jpg": return "image/jpeg";
            case "woff2": return "font/woff2";
            case "txt": return "text/plain";
            default: return "application/octet-stream";
        }
    }
}
