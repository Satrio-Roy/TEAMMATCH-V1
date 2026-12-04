package com.teammatch.team_match_mobile

import android.app.Notification
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors
import java.util.concurrent.ScheduledExecutorService
import java.util.concurrent.TimeUnit

class RealtimeNotificationService : Service() {
    companion object {
        const val PREFS_NAME = "teammatch_realtime_prefs"
        const val KEY_BASE_URL = "base_url"
        const val KEY_USER_ID = "user_id"
        private const val FOREGROUND_ID = 77001
    }

    private var executor: ScheduledExecutorService? = null
    @Volatile private var pollingInFlight = false
    private var trackedUserId: String = ""
    private var lastNotifId: Int = -1
    private var lastChatId: Int = -1

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        NotificationHelper.ensureChannels(this)
        promoteToForegroundSafely()
        startPollingLoop()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        promoteToForegroundSafely()
        if (executor == null || executor?.isShutdown == true) {
            startPollingLoop()
        }
        return START_STICKY
    }

    override fun onDestroy() {
        executor?.shutdownNow()
        executor = null
        super.onDestroy()
    }

    private fun promoteToForegroundSafely() {
        try {
            val launchIntent = Intent(this, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            val pendingFlags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            } else {
                PendingIntent.FLAG_UPDATE_CURRENT
            }
            val pendingIntent = PendingIntent.getActivity(this, 0, launchIntent, pendingFlags)

            val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Notification.Builder(this, NotificationHelper.SERVICE_CHANNEL_ID)
            } else {
                @Suppress("DEPRECATION")
                Notification.Builder(this).setPriority(Notification.PRIORITY_MIN)
            }

            val notif = builder
                .setSmallIcon(R.drawable.ic_stat_notification)
                .setContentTitle("TeamMatch Terhubung")
                .setContentText("Siap menerima pesan & notifikasi proyek secara real-time")
                .setOngoing(true)
                .setContentIntent(pendingIntent)
                .build()

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(FOREGROUND_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
            } else {
                startForeground(FOREGROUND_ID, notif)
            }
        } catch (_: Throwable) {
            // Jika perangkat membatasi foreground service dari background, thread executor tetap jalan
        }
    }

    private fun startPollingLoop() {
        executor?.shutdownNow()
        val pool = Executors.newSingleThreadScheduledExecutor()
        executor = pool
        pool.scheduleWithFixedDelay(
            { pollOnce() },
            0L,
            1500L,
            TimeUnit.MILLISECONDS
        )
    }

    private fun pollOnce() {
        if (pollingInFlight) return
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val baseUrl = (prefs.getString(KEY_BASE_URL, "https://teamfinder.web.id/api") ?: "https://teamfinder.web.id/api").trim()
        val rawUserId = (prefs.getString(KEY_USER_ID, null) ?: "").trim()
        val cleanUserId = rawUserId.replace(Regex("\\D"), "")

        if (baseUrl.isEmpty() || cleanUserId.isEmpty()) return

        if (trackedUserId != cleanUserId) {
            trackedUserId = cleanUserId
            lastNotifId = -1
            lastChatId = -1
        }

        pollingInFlight = true
        var conn: HttpURLConnection? = null
        try {
            val cleanBase = if (baseUrl.endsWith("/")) baseUrl.dropLast(1) else baseUrl
            val endpoint = "$cleanBase/realtime/pulse?user_id=$cleanUserId&since_notif_id=$lastNotifId&since_chat_id=$lastChatId"
            conn = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                connectTimeout = 2500
                readTimeout = 2500
                requestMethod = "GET"
                setRequestProperty("Accept", "application/json")
            }

            if (conn.responseCode == 200) {
                val bodyText = conn.inputStream.bufferedReader().use { it.readText() }
                val json = JSONObject(bodyText)
                if (json.optBoolean("success", false)) {
                    val newNotifs = json.optJSONArray("new_notifications")
                    if (newNotifs != null) {
                        for (i in 0 until newNotifs.length()) {
                            val item = newNotifs.optJSONObject(i) ?: continue
                            val id = item.optInt("id", 1)
                            val title = item.optString("judul", "Notifikasi TeamMatch")
                            val body = item.optString("pesan", "")
                            val isFromStudent = item.optBoolean("is_from_student", false)
                            val senderName = item.optString("sender_name", "").takeIf { it.isNotEmpty() && it != "null" }
                            val rawAvatar = item.optString("sender_avatar", "").takeIf { it.isNotEmpty() && it != "null" }

                            val avatarBmp = if (isFromStudent) {
                                val resolved = NotificationHelper.resolveAvatarUrl(cleanBase, rawAvatar)
                                NotificationHelper.fetchCircularAvatarFromUrl(resolved)
                            } else {
                                null
                            }

                            NotificationHelper.showHeadsUpNotification(
                                context = this,
                                id = 100000 + (id % 800000),
                                title = title,
                                body = body,
                                isFromStudent = isFromStudent,
                                senderName = senderName,
                                avatarBitmap = avatarBmp
                            )
                        }
                    }

                    val newMsgs = json.optJSONArray("new_messages")
                    if (newMsgs != null) {
                        for (i in 0 until newMsgs.length()) {
                            val item = newMsgs.optJSONObject(i) ?: continue
                            val id = item.optInt("id", 1)
                            val sender = item.optString("sender_name", "Rekan Mahasiswa").let {
                                if (it.isEmpty() || it == "null") "Rekan Mahasiswa" else it
                            }
                            val body = item.optString("pesan", "")
                            val rawAvatar = item.optString("sender_avatar", "").takeIf { it.isNotEmpty() && it != "null" }
                            val resolved = NotificationHelper.resolveAvatarUrl(cleanBase, rawAvatar)
                            val avatarBmp = NotificationHelper.fetchCircularAvatarFromUrl(resolved)

                            NotificationHelper.showHeadsUpNotification(
                                context = this,
                                id = 900000 + (id % 99000),
                                title = "Pesan Baru dari $sender",
                                body = body,
                                isFromStudent = true,
                                senderName = sender,
                                avatarBitmap = avatarBmp
                            )
                        }
                    }

                    lastNotifId = json.optInt("latest_notif_id", lastNotifId)
                    lastChatId = json.optInt("latest_chat_id", lastChatId)
                }
            }
        } catch (_: Throwable) {
            // Abaikan error jaringan sementara
        } finally {
            conn?.disconnect()
            pollingInFlight = false
        }
    }
}
