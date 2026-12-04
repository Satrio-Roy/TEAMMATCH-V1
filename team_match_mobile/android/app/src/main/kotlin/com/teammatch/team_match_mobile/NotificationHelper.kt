package com.teammatch.team_match_mobile

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.Rect
import android.graphics.Typeface
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.net.Uri
import android.os.Build
import android.util.LruCache
import java.net.HttpURLConnection
import java.net.URL
import kotlin.math.min

object NotificationHelper {
    const val ALERT_CHANNEL_ID = "teammatch_live_alerts_v3"
    private const val ALERT_CHANNEL_NAME = "Notifikasi Langsung TeamMatch"
    private const val ALERT_CHANNEL_DESC = "Notifikasi popup real-time pesan chat, undangan tim, dan proyek TeamMatch"

    const val SERVICE_CHANNEL_ID = "teammatch_bg_sync_channel"
    private const val SERVICE_CHANNEL_NAME = "Sinkronisasi Notifikasi Latar Belakang"

    private val avatarCache = object : LruCache<String, Bitmap>(30) {}

    fun ensureChannels(context: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

            val soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)
            val audioAttrs = AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build()

            val alertChannel = NotificationChannel(
                ALERT_CHANNEL_ID,
                ALERT_CHANNEL_NAME,
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = ALERT_CHANNEL_DESC
                enableVibration(true)
                vibrationPattern = longArrayOf(0, 250, 150, 250)
                enableLights(true)
                setSound(soundUri, audioAttrs)
                lockscreenVisibility = Notification.VISIBILITY_PUBLIC
            }
            manager.createNotificationChannel(alertChannel)

            val serviceChannel = NotificationChannel(
                SERVICE_CHANNEL_ID,
                SERVICE_CHANNEL_NAME,
                NotificationManager.IMPORTANCE_MIN
            ).apply {
                description = "Menjaga notifikasi chat & undangan TeamMatch tetap aktif di latar belakang"
                setShowBadge(false)
                enableVibration(false)
                setSound(null, null)
            }
            manager.createNotificationChannel(serviceChannel)
        }
    }

    fun areNotificationsAllowed(context: Context): Boolean {
        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                return false
            }
        }
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            manager.areNotificationsEnabled()
        } else {
            true
        }
    }

    fun resolveAvatarUrl(baseUrl: String, rawAvatar: String?): String? {
        val trimmed = rawAvatar?.trim() ?: return null
        if (trimmed.isEmpty() || trimmed == "null" || trimmed.startsWith("blob:")) return null

        val baseUri = try {
            Uri.parse(baseUrl)
        } catch (_: Throwable) {
            return null
        }
        val scheme = baseUri.scheme ?: "https"
        val host = baseUri.host ?: "teamfinder.web.id"
        val portPart = if (baseUri.port != -1) ":${baseUri.port}" else ""
        val origin = "$scheme://$host$portPart"

        if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
            return try {
                val parsed = Uri.parse(trimmed)
                val pHost = (parsed.host ?: "").lowercase()
                if (pHost == "localhost" || pHost == "127.0.0.1" || pHost == "10.0.2.2" || pHost == host.lowercase()) {
                    var path = parsed.path ?: ""
                    if (path.contains("/uploads/") && !path.contains("/api/uploads/")) {
                        path = path.replaceFirst("/uploads/", "/api/uploads/")
                    } else if (path.contains("/storage/") && !path.contains("/api/storage/")) {
                        path = path.replaceFirst("/storage/", "/api/storage/")
                    }
                    "$origin$path"
                } else {
                    trimmed
                }
            } catch (_: Throwable) {
                trimmed
            }
        }

        var cleanPath = if (trimmed.startsWith("/")) trimmed else "/$trimmed"
        if (cleanPath.contains("/uploads/") && !cleanPath.contains("/api/uploads/")) {
            cleanPath = cleanPath.replaceFirst("/uploads/", "/api/uploads/")
        } else if (cleanPath.contains("/storage/") && !cleanPath.contains("/api/storage/")) {
            cleanPath = cleanPath.replaceFirst("/storage/", "/api/storage/")
        }
        return "$origin$cleanPath"
    }

    fun fetchCircularAvatarFromUrl(resolvedUrl: String?): Bitmap? {
        if (resolvedUrl.isNullOrBlank()) return null
        avatarCache.get(resolvedUrl)?.let { return it }

        var conn: HttpURLConnection? = null
        return try {
            conn = (URL(resolvedUrl).openConnection() as HttpURLConnection).apply {
                connectTimeout = 2500
                readTimeout = 2500
                requestMethod = "GET"
                doInput = true
            }
            if (conn.responseCode == 200) {
                val bytes = conn.inputStream.use { it.readBytes() }
                if (bytes.isNotEmpty()) {
                    val raw = BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
                    if (raw != null) {
                        val circle = buildCircularAvatar(raw)
                        avatarCache.put(resolvedUrl, circle)
                        return circle
                    }
                }
            }
            null
        } catch (_: Throwable) {
            null
        } finally {
            conn?.disconnect()
        }
    }

    fun buildCircularAvatar(raw: Bitmap, targetSize: Int = 144): Bitmap {
        val squareSize = min(raw.width, raw.height)
        val xOffset = (raw.width - squareSize) / 2
        val yOffset = (raw.height - squareSize) / 2
        val cropped = Bitmap.createBitmap(raw, xOffset, yOffset, squareSize, squareSize)
        val scaled = Bitmap.createScaledBitmap(cropped, targetSize, targetSize, true)

        val output = Bitmap.createBitmap(targetSize, targetSize, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(output)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        val radius = targetSize / 2f

        canvas.drawCircle(radius, radius, radius, paint)
        paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
        canvas.drawBitmap(scaled, 0f, 0f, paint)
        return output
    }

    fun buildInitialsAvatar(name: String?, targetSize: Int = 144): Bitmap {
        val clean = (name ?: "M").trim()
        val parts = clean.split(Regex("\\s+")).filter { it.isNotEmpty() }
        val initials = when {
            parts.size >= 2 -> "${parts[0].first().uppercaseChar()}${parts[1].first().uppercaseChar()}"
            parts.size == 1 -> parts[0].first().uppercaseChar().toString()
            else -> "M"
        }

        val output = Bitmap.createBitmap(targetSize, targetSize, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(output)
        val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.parseColor("#2563EB")
            style = Paint.Style.FILL
        }
        val radius = targetSize / 2f
        canvas.drawCircle(radius, radius, radius, bgPaint)

        val textPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.WHITE
            textSize = targetSize * 0.40f
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
            textAlign = Paint.Align.CENTER
        }
        val textBounds = Rect()
        textPaint.getTextBounds(initials, 0, initials.length, textBounds)
        val yPos = radius - textBounds.exactCenterY()
        canvas.drawText(initials, radius, yPos, textPaint)
        return output
    }

    fun showHeadsUpNotification(
        context: Context,
        id: Int,
        title: String,
        body: String,
        isFromStudent: Boolean,
        senderName: String?,
        avatarBitmap: Bitmap? = null,
        avatarBytes: ByteArray? = null
    ) {
        ensureChannels(context)
        if (!areNotificationsAllowed(context)) return

        val launchIntent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_NEW_TASK
        }
        val pendingFlags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        } else {
            PendingIntent.FLAG_UPDATE_CURRENT
        }
        val pendingIntent = PendingIntent.getActivity(context, id, launchIntent, pendingFlags)

        val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Notification.Builder(context, ALERT_CHANNEL_ID)
        } else {
            @Suppress("DEPRECATION")
            Notification.Builder(context)
                .setPriority(Notification.PRIORITY_HIGH)
                .setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION))
                .setDefaults(Notification.DEFAULT_ALL)
        }

        val largeIcon: Bitmap? = if (isFromStudent) {
            when {
                avatarBitmap != null -> avatarBitmap
                avatarBytes != null && avatarBytes.isNotEmpty() -> {
                    val decoded = try {
                        BitmapFactory.decodeByteArray(avatarBytes, 0, avatarBytes.size)
                    } catch (_: Throwable) {
                        null
                    }
                    if (decoded != null) buildCircularAvatar(decoded) else buildInitialsAvatar(senderName)
                }
                else -> buildInitialsAvatar(senderName)
            }
        } else {
            try {
                BitmapFactory.decodeResource(context.resources, R.drawable.ic_launcher_foreground)
            } catch (_: Throwable) {
                null
            }
        }

        builder
            .setSmallIcon(R.drawable.ic_stat_notification)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(Notification.BigTextStyle().bigText(body))
            .setAutoCancel(true)
            .setShowWhen(true)
            .setWhen(System.currentTimeMillis())
            .setContentIntent(pendingIntent)
            .setCategory(if (isFromStudent) Notification.CATEGORY_MESSAGE else Notification.CATEGORY_REMINDER)

        if (largeIcon != null) {
            builder.setLargeIcon(largeIcon)
        }

        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        manager.notify(id, builder.build())
    }
}
