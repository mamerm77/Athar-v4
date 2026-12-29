package app.athar.mobile

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.DpSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.GlanceTheme
import androidx.glance.ImageProvider
import androidx.glance.LocalSize
import androidx.glance.action.clickable
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver
import androidx.glance.appwidget.LinearProgressIndicator
import androidx.glance.appwidget.SizeMode
import androidx.glance.action.actionStartActivity
import androidx.glance.appwidget.cornerRadius
import androidx.glance.appwidget.provideContent
import androidx.glance.appwidget.updateAll
import androidx.glance.background
import androidx.glance.layout.Alignment
import androidx.glance.layout.Column
import androidx.glance.layout.ContentScale
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.fillMaxWidth
import androidx.glance.layout.height
import androidx.glance.layout.padding
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextAlign
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import org.json.JSONArray
import java.util.Calendar

/**
 * ATHAR home-screen widgets (Jetpack Glance).
 * AtharWidget: next prayer with time left, and on bigger sizes today's five prayers, istighfar, dhikr and khatmah.
 * AtharAyahWidget: the ayah of the day.
 * The next prayer is worked out on the device from the times the app sends (four days ahead),
 * so it stays right after a prayer passes even if the app is not opened.
 * Data arrives through the AtharWidget Capacitor plugin and is kept in SharedPreferences.
 */
class AtharWidget : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = AtharGlance()
    companion object {
        const val PREFS = "athar_widget"
        @JvmStatic fun refresh(ctx: Context) { CoroutineScope(Dispatchers.Default).launch { AtharGlance().updateAll(ctx) } }
    }
}

class AtharAyahWidget : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = AyahGlance()
    companion object {
        @JvmStatic fun refresh(ctx: Context) { CoroutineScope(Dispatchers.Default).launch { AyahGlance().updateAll(ctx) } }
    }
}

private data class Prayer(val name: String, val at: Long, val key: String)
private data class Snapshot(
    val today: Int, val goal: Int, val dhikr: Int, val khatmah: Int, val pages: Int, val pageGoal: Int,
    val next: Prayer?, val todayList: List<Prayer>, val rtl: Boolean, val fallback: String,
    val city: String, val hijri: String, val ayah: String, val ayahRef: String, val ctx: Context,
) { fun hm(at: Long): String = AtharHome.hm(ctx, at) }

private fun read(ctx: Context): Snapshot {
    val p = ctx.getSharedPreferences(AtharWidget.PREFS, Context.MODE_PRIVATE)
    val all = ArrayList<Prayer>()
    try {
        val arr = JSONArray(p.getString("times", "[]"))
        for (i in 0 until arr.length()) { val e = arr.getJSONArray(i); all.add(Prayer(e.getString(0), e.getLong(1), if (e.length() > 2) e.getString(2) else "")) }
    } catch (_: Exception) { }
    val now = System.currentTimeMillis()
    val next = all.firstOrNull { it.at > now && it.key != "sunrise" }
    val day = Calendar.getInstance(); val y = day.get(Calendar.YEAR); val d = day.get(Calendar.DAY_OF_YEAR)
    val todayList = all.filter { val c = Calendar.getInstance(); c.timeInMillis = it.at; c.get(Calendar.YEAR) == y && c.get(Calendar.DAY_OF_YEAR) == d }.ifEmpty { all.take(6) }
    val fresh = p.getString("day", "").let { it.isNullOrEmpty() || it == AtharHome.dayKey(now) }
    return Snapshot(
        if (fresh) p.getInt("today", 0) else 0, p.getInt("goal", 0), if (fresh) p.getInt("dhikr", 0) else 0, p.getInt("khatmah", -1), if (fresh) p.getInt("pages", 0) else 0, p.getInt("pageGoal", 0),
        next, todayList, p.getBoolean("rtl", false), p.getString("next", "") ?: "",
        p.getString("city", "") ?: "", p.getString("hijri", "") ?: "", p.getString("ayah", "") ?: "", p.getString("ayahRef", "") ?: "", ctx,
    )
}

private val Bg = ColorProvider(Color(0xE60E2A20))
private val Ink = ColorProvider(Color(0xFFF4EBDD))
private val Muted = ColorProvider(Color(0xFFBFC9C2))
private val Gold = ColorProvider(Color(0xFFD6B56D))
private class Look(ctx: Context, id: String) {
    private val k = AtharHome.Look(ctx, id)
    val pic = k.pic
    val themed = k.on && k.pic == null
    val card = ColorProvider(Color(k.card))
    val ink = if (themed || k.light) ColorProvider(Color(k.ink)) else Ink
    val muted = if (themed || k.light) ColorProvider(Color(k.ink2)) else if (pic != null) Ink else Muted
    val gold = if (themed) ColorProvider(Color(k.accent)) else if (k.light) ColorProvider(Color(0xFF6B4A10)) else Gold
    val track = ColorProvider(Color((k.ink and 0xFFFFFF) or 0x33000000))
}
private fun look(ctx: Context, id: String) = Look(ctx, id)
private fun GlanceModifier.paper(l: Look) = if (l.pic != null) background(ImageProvider(l.pic), ContentScale.Crop) else if (l.themed) background(l.card) else background(Bg)
private fun left(at: Long, rtl: Boolean): String {
    val mins = ((at - System.currentTimeMillis()) / 60000).toInt().coerceAtLeast(0); val h = mins / 60; val m = mins % 60
    return if (rtl) (if (h > 0) "بعد $h س $m د" else "بعد $m د") else (if (h > 0) "in ${h}h ${m}m" else "in ${m}m")
}

class AtharGlance : GlanceAppWidget() {
    companion object {
        private val SMALL = DpSize(110.dp, 60.dp)
        private val MEDIUM = DpSize(180.dp, 110.dp)
        private val LARGE = DpSize(250.dp, 180.dp)
    }
    override val sizeMode = SizeMode.Responsive(setOf(SMALL, MEDIUM, LARGE))
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        val s = read(context)
        val l = look(context, "prayer"); provideContent { GlanceTheme { Body(s, l) } }
    }
}

@Composable
private fun Body(s: Snapshot, l: Look) {
    val size = LocalSize.current
    val align = if (s.rtl) Alignment.End else Alignment.Start
    Column(
        modifier = GlanceModifier.fillMaxSize().paper(l).cornerRadius(22.dp).padding(12.dp).clickable(actionStartActivity<MainActivity>()),
        horizontalAlignment = align,
    ) {
        if (size.height >= 100.dp) Text(if (s.city.isNotEmpty()) "ATHAR · ${s.city}" else "ATHAR | أثر", style = TextStyle(color = l.gold, fontSize = 12.sp, fontWeight = FontWeight.Bold))
        val n = s.next
        if (n != null) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(n.name, style = TextStyle(color = l.ink, fontSize = 18.sp, fontWeight = FontWeight.Bold))
                Text("  ${s.hm(n.at)}", style = TextStyle(color = l.gold, fontSize = 18.sp, fontWeight = FontWeight.Bold))
            }
            Text(left(n.at, s.rtl), style = TextStyle(color = l.muted, fontSize = 12.sp))
        } else {
            Text(s.fallback.ifEmpty { if (s.rtl) "اختر مدينة في التطبيق" else "Set a location in the app" }, style = TextStyle(color = l.muted, fontSize = 12.sp))
        }
        if (size.height >= 170.dp && s.todayList.isNotEmpty()) {
            Spacer(GlanceModifier.height(8.dp))
            Row(modifier = GlanceModifier.fillMaxWidth()) {
                for (p in s.todayList) {
                    val on = n != null && p.at == n.at
                    Column(modifier = GlanceModifier.defaultWeight(), horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(p.name, style = TextStyle(color = if (on) l.gold else l.muted, fontSize = 10.sp, textAlign = TextAlign.Center))
                        Text(s.hm(p.at), style = TextStyle(color = if (on) l.gold else l.ink, fontSize = 12.sp, fontWeight = if (on) FontWeight.Bold else FontWeight.Normal, textAlign = TextAlign.Center))
                    }
                }
            }
        }
        if (size.height >= 100.dp) {
            Spacer(GlanceModifier.height(8.dp))
            val label = if (s.rtl) "الاستغفار اليوم" else "Istighfar today"
            Text("$label · ${s.today}${if (s.goal > 0) " / ${s.goal}" else ""}", style = TextStyle(color = l.ink, fontSize = 12.sp))
            if (s.goal > 0) {
                Spacer(GlanceModifier.height(4.dp))
                LinearProgressIndicator(progress = (s.today.toFloat() / s.goal).coerceIn(0f, 1f), modifier = GlanceModifier.fillMaxWidth().height(5.dp), color = l.gold, backgroundColor = l.track)
            }
        }
        if (size.height >= 170.dp) {
            Spacer(GlanceModifier.height(6.dp))
            val parts = ArrayList<String>()
            parts.add((if (s.rtl) "الذكر " else "Dhikr ") + s.dhikr)
            if (s.pageGoal > 0) parts.add((if (s.rtl) "القراءة " else "Pages ") + "${s.pages}/${s.pageGoal}")
            if (s.khatmah >= 0) parts.add((if (s.rtl) "الختمة " else "Khatmah ") + "${s.khatmah}%")
            Text(parts.joinToString("  ·  "), style = TextStyle(color = l.muted, fontSize = 11.sp))
        }
    }
}

class AyahGlance : GlanceAppWidget() {
    override val sizeMode = SizeMode.Exact
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        val s = read(context); val l = look(context, "ayah")
        provideContent {
            GlanceTheme {
                Column(
                    modifier = GlanceModifier.fillMaxSize().paper(l).cornerRadius(22.dp).padding(14.dp).clickable(actionStartActivity<MainActivity>()),
                    horizontalAlignment = Alignment.CenterHorizontally, verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(if (s.rtl) "آية اليوم" else "Ayah of the day", style = TextStyle(color = l.gold, fontSize = 12.sp, fontWeight = FontWeight.Bold))
                    Spacer(GlanceModifier.height(6.dp))
                    Text(s.ayah.ifEmpty { if (s.rtl) "افتح أثر مرة واحدة لتظهر آية اليوم" else "Open ATHAR once to show today's ayah" },
                        style = TextStyle(color = l.ink, fontSize = 17.sp, textAlign = TextAlign.Center))
                    Spacer(GlanceModifier.height(6.dp))
                    Text(s.ayahRef, style = TextStyle(color = l.muted, fontSize = 11.sp, textAlign = TextAlign.Center))
                }
            }
        }
    }
}
