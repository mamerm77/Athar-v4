package app.athar.mobile;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Bundle;
import android.os.IBinder;
import android.os.PowerManager;
import androidx.core.app.ServiceCompat;

/** Keeps recitation playing with the screen off and shows its controls on the lock screen. The sound itself is ATHAR's own player. */
public class PlaybackService extends Service {
    static final int NOTE = 4730;
    private static final String ACT = "app.athar.mobile.MEDIA.";
    private MediaSession session;
    private PowerManager.WakeLock wake;

    @Override
    public void onCreate() {
        super.onCreate();
        session = new MediaSession(this, "ATHAR");
        session.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { AtharNativePlugin.media("play", -1); }
            @Override public void onPause() { AtharNativePlugin.media("pause", -1); }
            @Override public void onStop() { AtharNativePlugin.media("pause", -1); }
            @Override public void onSkipToNext() { AtharNativePlugin.media("nexttrack", -1); }
            @Override public void onSkipToPrevious() { AtharNativePlugin.media("previoustrack", -1); }
            @Override public void onSeekTo(long p) { AtharNativePlugin.media("seekto", p / 1000d); }
        });
        session.setActive(true);
        wake = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "athar:play");
        wake.setReferenceCounted(false);
    }

    @Override
    public int onStartCommand(Intent in, int flags, int id) {
        if (in == null) { stopSelf(); return START_NOT_STICKY; }
        String a = in.getAction();
        if (a != null && a.startsWith(ACT)) { AtharNativePlugin.media(a.substring(ACT.length()), -1); return START_NOT_STICKY; }
        Bundle x = in.getExtras() == null ? new Bundle() : in.getExtras();
        boolean on = x.getBoolean("playing");
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("athar_play", "أثر طيّب", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false);
            ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).createNotificationChannel(ch);
        }
        long acts = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_STOP;
        if (x.getBoolean("next")) acts |= PlaybackState.ACTION_SKIP_TO_NEXT;
        if (x.getBoolean("prev")) acts |= PlaybackState.ACTION_SKIP_TO_PREVIOUS;
        if (x.getLong("duration") > 0) acts |= PlaybackState.ACTION_SEEK_TO;
        session.setMetadata(new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, x.getString("title")).putString(MediaMetadata.METADATA_KEY_ARTIST, x.getString("artist")).putLong(MediaMetadata.METADATA_KEY_DURATION, x.getLong("duration") > 0 ? x.getLong("duration") : -1).build());
        session.setPlaybackState(new PlaybackState.Builder().setActions(acts).setState(on ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, x.getLong("position"), x.getFloat("rate", 1f)).build());
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, "athar_play") : new Notification.Builder(this);
        Intent open = getPackageManager().getLaunchIntentForPackage(getPackageName());
        b.setSmallIcon(R.drawable.ic_stat_athar).setContentTitle(x.getString("title")).setContentText(x.getString("artist")).setShowWhen(false).setOngoing(on).setVisibility(Notification.VISIBILITY_PUBLIC)
            .setContentIntent(PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        int n = 0;
        if (x.getBoolean("prev")) { b.addAction(btn(android.R.drawable.ic_media_previous, "previoustrack")); n++; }
        b.addAction(btn(on ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play, on ? "pause" : "play")); n++;
        if (x.getBoolean("next")) { b.addAction(btn(android.R.drawable.ic_media_next, "nexttrack")); n++; }
        int[] small = new int[n];
        for (int i = 0; i < n; i++) small[i] = i;
        b.setStyle(new Notification.MediaStyle().setMediaSession(session.getSessionToken()).setShowActionsInCompactView(small));
        ServiceCompat.startForeground(this, NOTE, b.build(), Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK : 0);
        if (on) wake.acquire(6 * 3600000L);
        else { if (wake.isHeld()) wake.release(); ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_DETACH); }
        return START_NOT_STICKY;
    }

    private Notification.Action btn(int icon, String what) {
        PendingIntent p = PendingIntent.getService(this, what.hashCode(), new Intent(this, PlaybackService.class).setAction(ACT + what), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(Icon.createWithResource(this, icon), what, p).build();
    }

    static void close(Context c) {
        c.stopService(new Intent(c, PlaybackService.class));
        ((NotificationManager) c.getSystemService(NOTIFICATION_SERVICE)).cancel(NOTE);
    }

    @Override public void onTaskRemoved(Intent i) { close(this); }
    @Override public void onDestroy() { if (wake.isHeld()) wake.release(); session.release(); super.onDestroy(); }
    @Override public IBinder onBind(Intent i) { return null; }
}
