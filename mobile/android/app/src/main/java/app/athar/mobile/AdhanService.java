package app.athar.mobile;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import java.io.File;

/** Plays the adhan recording the person chose, with a Stop button. A phone on silent or vibrate stays silent. */
public class AdhanService extends Service {
    static final int NOTE = 4720;
    static final String STOP = "app.athar.mobile.ADHAN_STOP";
    private MediaPlayer mp;
    private AudioFocusRequest focus;

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationChannel ch = new NotificationChannel("athar_adhan", AdhanStore.prefs(c).getString("channel", "Adhan"), NotificationManager.IMPORTANCE_HIGH);
        ch.setSound(null, null); // the recording itself is the sound
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        ((NotificationManager) c.getSystemService(NOTIFICATION_SERVICE)).createNotificationChannel(ch);
    }

    static NotificationCompat.Builder note(Context c, Intent in, boolean playing) {
        channel(c);
        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, "athar_adhan").setSmallIcon(R.drawable.ic_stat_athar)
            .setContentTitle(in.getStringExtra("title")).setContentText(in.getStringExtra("body")).setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_ALARM).setVisibility(NotificationCompat.VISIBILITY_PUBLIC).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        if (playing) {
            PendingIntent stop = PendingIntent.getService(c, 1, new Intent(c, AdhanService.class).setAction(STOP), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
            b.setDeleteIntent(stop).addAction(0, AdhanStore.prefs(c).getString("stop", "Stop"), stop);
        }
        return b;
    }

    static void plain(Context c, Intent in) {
        try { ((NotificationManager) c.getSystemService(NOTIFICATION_SERVICE)).notify(NOTE, note(c, in, false).build()); } catch (Exception ignored) {}
    }

    @Override
    public int onStartCommand(Intent in, int flags, int id) {
        if (in == null || STOP.equals(in.getAction())) { finish(false); return START_NOT_STICKY; }
        ServiceCompat.startForeground(this, NOTE, note(this, in, true).build(), Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK : 0);
        release();
        AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
        File f = AdhanStore.file(this, in.getStringExtra("slot"));
        if (am.getRingerMode() != AudioManager.RINGER_MODE_NORMAL || f.length() == 0 || AdhanStore.prefs(this).getBoolean("mute", false)) { keep(in); return START_NOT_STICKY; }
        AudioAttributes at = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build();
        try {
            if (Build.VERSION.SDK_INT >= 26) {
                focus = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT).setAudioAttributes(at).setOnAudioFocusChangeListener(x -> { if (x == AudioManager.AUDIOFOCUS_LOSS) keep(in); }).build();
                am.requestAudioFocus(focus);
            }
            mp = new MediaPlayer();
            mp.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
            mp.setAudioAttributes(at);
            mp.setDataSource(f.getAbsolutePath());
            float v = AdhanStore.prefs(this).getFloat("volume", .8f);
            mp.setVolume(v, v);
            mp.setOnCompletionListener(x -> keep(in));
            mp.setOnErrorListener((x, a, b) -> { keep(in); return true; });
            mp.setOnPreparedListener(MediaPlayer::start);
            mp.prepareAsync();
            AdhanStore.prefs(this).edit().putLong("last", System.currentTimeMillis()).apply();
        } catch (Exception e) { android.util.Log.e("ATHAR", "adhan", e); keep(in); }
        return START_NOT_STICKY;
    }

    /** Sound finished: leave the prayer notice, without the Stop button. */
    private void keep(Intent in) { finish(true); plain(this, in); }

    private void finish(boolean detach) {
        release();
        ServiceCompat.stopForeground(this, detach ? ServiceCompat.STOP_FOREGROUND_DETACH : ServiceCompat.STOP_FOREGROUND_REMOVE);
        stopSelf();
    }

    private void release() {
        if (mp != null) { try { mp.release(); } catch (Exception ignored) {} mp = null; }
        if (focus != null && Build.VERSION.SDK_INT >= 26) { ((AudioManager) getSystemService(AUDIO_SERVICE)).abandonAudioFocusRequest(focus); focus = null; }
    }

    @Override public void onDestroy() { release(); super.onDestroy(); }
    @Override public IBinder onBind(Intent i) { return null; }
}
