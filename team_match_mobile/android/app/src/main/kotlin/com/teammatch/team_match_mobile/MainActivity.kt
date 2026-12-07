package com.teammatch.team_match_mobile

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel

class MainActivity : FlutterActivity() {
    companion object {
        private const val METHOD_CHANNEL = "com.teammatch/notifications"
        private const val DEEP_LINK_CHANNEL = "com.teammatch/deeplink"
        private const val AUTH_PREFS_NAME = "teammatch_auth_prefs"
        private const val KEY_AUTH_SESSION = "auth_session_json"
        private const val KEY_AUTH_PROFILE = "auth_profile_json"
        private const val REQUEST_NOTIFICATION_PERMISSION = 1001
    }

    private var pendingDeepLink: String? = null
    private var deepLinkChannel: MethodChannel? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        NotificationHelper.ensureChannels(this)
        requestNotificationPermissionIfNeeded()
        captureDeepLinkFromIntent(intent, notifyFlutter = false)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        captureDeepLinkFromIntent(intent, notifyFlutter = true)
    }

    private fun captureDeepLinkFromIntent(intent: Intent?, notifyFlutter: Boolean) {
        if (intent?.action != Intent.ACTION_VIEW) return
        val dataString = intent.dataString?.trim()
        if (dataString.isNullOrEmpty()) return

        val ch = deepLinkChannel
        if (notifyFlutter && ch != null) {
            pendingDeepLink = dataString
            ch.invokeMethod("onDeepLink", dataString, object : MethodChannel.Result {
                override fun success(result: Any?) {
                    if (result == true) {
                        pendingDeepLink = null
                    }
                }
                override fun error(errorCode: String, errorMessage: String?, errorDetails: Any?) {}
                override fun notImplemented() {}
            })
        } else {
            pendingDeepLink = dataString
        }
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)

        deepLinkChannel = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, DEEP_LINK_CHANNEL).also { channel ->
            channel.setMethodCallHandler { call, result ->
                when (call.method) {
                    "consumeInitialLink" -> {
                        val link = pendingDeepLink
                        pendingDeepLink = null
                        result.success(link)
                    }
                    else -> result.notImplemented()
                }
            }
        }

        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, METHOD_CHANNEL)
            .setMethodCallHandler { call, result ->
                when (call.method) {
                    "saveSession" -> {
                        val session = call.argument<String>("session") ?: ""
                        getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
                            .edit()
                            .putString(KEY_AUTH_SESSION, session)
                            .commit()
                        result.success(true)
                    }
                    "getSession" -> {
                        val session = getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
                            .getString(KEY_AUTH_SESSION, null)
                        result.success(session)
                    }
                    "saveProfile" -> {
                        val profile = call.argument<String>("profile") ?: ""
                        getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
                            .edit()
                            .putString(KEY_AUTH_PROFILE, profile)
                            .commit()
                        result.success(true)
                    }
                    "getProfile" -> {
                        val profile = getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
                            .getString(KEY_AUTH_PROFILE, null)
                        result.success(profile)
                    }
                    "clearSession" -> {
                        getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
                            .edit()
                            .remove(KEY_AUTH_SESSION)
                            .remove(KEY_AUTH_PROFILE)
                            .commit()
                        result.success(true)
                    }
                    "init", "requestPermission" -> {
                        NotificationHelper.ensureChannels(this)
                        requestNotificationPermissionIfNeeded()
                        result.success(NotificationHelper.areNotificationsAllowed(this))
                    }
                    "startBackgroundSync" -> {
                        val baseUrl = call.argument<String>("baseUrl") ?: ""
                        val userId = call.argument<String>("userId") ?: ""
                        getSharedPreferences(RealtimeNotificationService.PREFS_NAME, Context.MODE_PRIVATE)
                            .edit()
                            .putString(RealtimeNotificationService.KEY_BASE_URL, baseUrl)
                            .putString(RealtimeNotificationService.KEY_USER_ID, userId)
                            .apply()

                        val serviceIntent = Intent(this, RealtimeNotificationService::class.java)
                        try {
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                                startForegroundService(serviceIntent)
                            } else {
                                startService(serviceIntent)
                            }
                        } catch (_: Throwable) {
                            try {
                                startService(serviceIntent)
                            } catch (_: Throwable) {}
                        }
                        result.success(true)
                    }
                    "stopBackgroundSync" -> {
                        getSharedPreferences(RealtimeNotificationService.PREFS_NAME, Context.MODE_PRIVATE)
                            .edit()
                            .remove(RealtimeNotificationService.KEY_USER_ID)
                            .apply()
                        try {
                            stopService(Intent(this, RealtimeNotificationService::class.java))
                        } catch (_: Throwable) {}
                        result.success(true)
                    }
                    "showNotification" -> {
                        val id = call.argument<Int>("id") ?: (System.currentTimeMillis() % Int.MAX_VALUE).toInt()
                        val title = call.argument<String>("title") ?: "TeamMatch"
                        val body = call.argument<String>("body") ?: ""
                        val isFromStudent = call.argument<Boolean>("isFromStudent") ?: false
                        val senderName = call.argument<String>("senderName")
                        val avatarBytes = call.argument<ByteArray>("avatarBytes")
                        NotificationHelper.showHeadsUpNotification(
                            context = this,
                            id = id,
                            title = title,
                            body = body,
                            isFromStudent = isFromStudent,
                            senderName = senderName,
                            avatarBytes = avatarBytes
                        )
                        result.success(true)
                    }
                    "shareText" -> {
                        val text = call.argument<String>("text") ?: ""
                        val subject = call.argument<String>("subject") ?: "Lowongan Proyek TeamMatch"
                        if (text.isBlank()) {
                            result.success(false)
                            return@setMethodCallHandler
                        }
                        try {
                            val sendIntent = Intent(Intent.ACTION_SEND).apply {
                                type = "text/plain"
                                putExtra(Intent.EXTRA_SUBJECT, subject)
                                putExtra(Intent.EXTRA_TEXT, text)
                            }
                            val chooser = Intent.createChooser(sendIntent, "Bagikan Lowongan Proyek")
                            startActivity(chooser)
                            result.success(true)
                        } catch (_: Throwable) {
                            result.success(false)
                        }
                    }
                    else -> result.notImplemented()
                }
            }
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(
                    arrayOf(Manifest.permission.POST_NOTIFICATIONS),
                    REQUEST_NOTIFICATION_PERMISSION
                )
            }
        }
    }
}
