package app.athar.mobile;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import androidx.core.content.ContextCompat;

/** Wakes at prayer time, and sets the alarms again after a restart, an update or a clock change. */
public class AdhanReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        if (!"app.athar.mobile.ADHAN".equals(in.getAction())) { AdhanStore.arm(c); return; }
        // A phone that was off or asleep past the time does not call an adhan late.
        boolean late = System.currentTimeMillis() - in.getLongExtra("at", 0) > 10 * 60000L;
        Intent s = new Intent(c, AdhanService.class).putExtras(in);
        if (!late) {
            try { ContextCompat.startForegroundService(c, s); return; } catch (Exception ignored) { /* not allowed right now: show it without sound */ }
        }
        AdhanService.plain(c, in);
    }
}
