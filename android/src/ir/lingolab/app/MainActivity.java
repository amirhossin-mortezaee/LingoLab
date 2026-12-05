package ir.lingolab.app;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.widget.FrameLayout;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import android.net.wifi.WifiManager;
import java.net.InetSocketAddress;
import java.net.SocketTimeoutException;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class MainActivity extends Activity {
    private WebView web;
    private FrameLayout root;
    private AssetServer server;
    private TextToSpeech tts;
    private boolean ttsReady;
    private boolean ttsFailed;
    private final List<TtsJob> pendingTts = new ArrayList<TtsJob>();
    private SpeechRecognizer recognizer;
    private boolean listening;
    private int sttId = -1;
    private volatile String sttPartial = "";
    private volatile ArrayList<String> lastResults = new ArrayList<String>();

    private static final int REQ_BACKUP_SAVE = 501;
    private static final int REQ_BACKUP_OPEN = 502;
    private static final int REQ_INSTALL_PACKAGE = 503;
    private static final int SYNC_UDP_PORT = 8139;
    private volatile String backupJson = "";
    private String backupName = "lingolab-backup.json";
    private volatile boolean syncDiscovering;

    private static final class TtsJob {
        final String text;
        final float rate;
        final int id;

        TtsJob(String text, float rate, int id) {
            this.text = text;
            this.rate = rate;
            this.id = id;
        }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        try {
            server = new AssetServer(getApplicationContext());
            server.start();
        } catch (IOException e) {
            server = null; // fall back to file:// below
        }

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                String scheme = u.getScheme();
                if (("http".equals(scheme) || "https".equals(scheme))
                        && !"127.0.0.1".equals(u.getHost()) && !"localhost".equals(u.getHost())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    } catch (Exception ignored) { }
                    return true;
                }
                return false;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (hasMic()) {
                            request.grant(request.getResources());
                        } else {
                            request.deny();
                        }
                    }
                });
            }
        });
        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        web.addJavascriptInterface(new SttBridge(), "AndroidSTT");
        web.addJavascriptInterface(new BackupBridge(), "AndroidBackup");
        web.addJavascriptInterface(new SyncBridge(), "AndroidSync");
        web.addJavascriptInterface(new UpdateBridge(this), "AndroidUpdate");

        // Android 15+ draws the window edge-to-edge. A FrameLayout wrapper is needed because
        // WebView does not reliably offset its rendered page by its own padding.
        root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        applyEdgeToEdge();
        colorSystemBars();

        String url = server != null ? server.url() : "file:///android_asset/www/index.html";
        web.loadUrl(url);

        initTts();
        if (Build.VERSION.SDK_INT >= 23 && !hasMic()) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 7);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        // Re-apply insets when coming back (rotation, split screen, nav mode change).
        if (hasFocus && root != null) {
            root.requestApplyInsets();
        }
    }

    private boolean isDark() {
        int mode = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mode == Configuration.UI_MODE_NIGHT_YES;
    }

    /**
     * Android 15+ (and mandatorily 16+) draws the window edge-to-edge: the status bar and
     * navigation bar sit on top of the content. Pad the WebView by the system-bar insets so
     * the app header and tab bar are never hidden underneath them.
     */
    private void applyEdgeToEdge() {
        final int bg = Color.parseColor(isDark() ? "#12141C" : "#F4F1EA");
        web.setBackgroundColor(bg);
        root.setBackgroundColor(bg);
        getWindow().getDecorView().setBackgroundColor(bg);
        if (Build.VERSION.SDK_INT >= 21) {
            root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override
                public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                    int top, bottom, left, right;
                    if (Build.VERSION.SDK_INT >= 30) {
                        android.graphics.Insets bars = insets.getInsets(
                                WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                        top = bars.top; bottom = bars.bottom; left = bars.left; right = bars.right;
                    } else {
                        top = insets.getSystemWindowInsetTop();
                        bottom = insets.getSystemWindowInsetBottom();
                        left = insets.getSystemWindowInsetLeft();
                        right = insets.getSystemWindowInsetRight();
                    }
                    if (v.getPaddingTop() != top || v.getPaddingBottom() != bottom
                            || v.getPaddingLeft() != left || v.getPaddingRight() != right) {
                        v.setPadding(left, top, right, bottom);
                    }
                    return insets;
                }
            });
            root.requestApplyInsets();
            // Insets are dispatched after the first layout; ask again once attached.
            root.post(new Runnable() {
                @Override
                public void run() {
                    root.requestApplyInsets();
                }
            });
        }
    }

    private void colorSystemBars() {
        boolean dark = isDark();
        int color = Color.parseColor(dark ? "#12141C" : "#F4F1EA");
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(color);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(dark ? 0 : mask, mask);
            }
        }
        if (Build.VERSION.SDK_INT >= 23) {
            int flags = getWindow().getDecorView().getSystemUiVisibility();
            if (dark) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            } else {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            }
            getWindow().getDecorView().setSystemUiVisibility(flags);
        }
    }

    private boolean hasMic() {
        return Build.VERSION.SDK_INT < 23
                || checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private void initTts() {
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status == TextToSpeech.SUCCESS && tts != null) {
                    int lang = tts.setLanguage(Locale.US);
                    if (lang == TextToSpeech.LANG_MISSING_DATA || lang == TextToSpeech.LANG_NOT_SUPPORTED) {
                        lang = tts.setLanguage(Locale.ENGLISH);
                    }
                    ttsReady = lang != TextToSpeech.LANG_MISSING_DATA
                            && lang != TextToSpeech.LANG_NOT_SUPPORTED;
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override public void onStart(String id) { }
                        @Override public void onDone(String id) { finishTts(id, true); }
                        @Override public void onError(String id) { finishTts(id, false); }
                        @Override public void onError(String id, int code) { finishTts(id, false); }
                    });
                }
                if (ttsReady) flushTts();
                else failTts();
            }
        });
    }

    private void failTts() {
        ttsFailed = true;
        for (TtsJob job : new ArrayList<TtsJob>(pendingTts)) finishTts("u" + job.id, false);
        pendingTts.clear();
    }

    private void flushTts() {
        if (!ttsReady || tts == null) return;
        List<TtsJob> jobs = new ArrayList<TtsJob>(pendingTts);
        pendingTts.clear();
        for (TtsJob job : jobs) speakNow(job);
    }

    private void speakNow(final TtsJob job) {
        if (tts == null || !ttsReady) {
            pendingTts.add(job);
            return;
        }
        tts.setSpeechRate(job.rate);
        int result = tts.speak(job.text, TextToSpeech.QUEUE_FLUSH, null, "u" + job.id);
        if (result == TextToSpeech.ERROR) finishTts("u" + job.id, false);
    }

    private void finishTts(String utteranceId, final boolean ok) {
        if (utteranceId == null || !utteranceId.startsWith("u")) return;
        final int id;
        try {
            id = Integer.parseInt(utteranceId.substring(1));
        } catch (NumberFormatException e) {
            return;
        }
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    web.evaluateJavascript("window.__ttsDone(" + id + "," + ok + ")", null);
                }
            }
        });
    }

    private final class TtsBridge {
        @JavascriptInterface
        public void speak(String text, double rate, int id) {
            if (text == null || text.trim().isEmpty()) return;
            final TtsJob job = new TtsJob(text.trim(), (float) Math.max(0.5, Math.min(1.5, rate)), id);
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (ttsFailed) { finishTts("u" + job.id, false); return; }
                    if (ttsReady) speakNow(job);
                    else pendingTts.add(job);
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    pendingTts.clear();
                    if (tts != null) tts.stop();
                }
            });
        }
    }

    private final class SttBridge {
        @JavascriptInterface
        public boolean available() {
            try {
                return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
            } catch (Throwable t) {
                return false;
            }
        }

        @JavascriptInterface
        public void start(final int id, final String lang) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    startListening(id, lang == null || lang.trim().isEmpty() ? "en-US" : lang);
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    stopListening();
                }
            });
        }
    }


    private final class BackupBridge {
        @JavascriptInterface
        public void save(final String json, final String name) {
            backupJson = json == null ? "" : json;
            backupName = (name == null || name.trim().isEmpty()) ? "lingolab-backup.json" : name.trim();
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("application/json");
                    intent.putExtra(Intent.EXTRA_TITLE, backupName);
                    try {
                        startActivityForResult(intent, REQ_BACKUP_SAVE);
                    } catch (Throwable t) {
                        emitBackupSaved(false, "برنامه‌ای برای ذخیره‌ی فایل پیدا نشد.");
                    }
                }
            });
        }

        @JavascriptInterface
        public void pick() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                            "application/json", "text/plain", "application/octet-stream"
                    });
                    try {
                        startActivityForResult(intent, REQ_BACKUP_OPEN);
                    } catch (Throwable t) {
                        emitBackupPicked(false, "", "برنامه‌ای برای انتخاب فایل پیدا نشد.");
                    }
                }
            });
        }
    }

    private final class SyncBridge {
        @JavascriptInterface
        public boolean available() {
            return true;
        }

        @JavascriptInterface
        public void discover(final int timeoutMs) {
            if (syncDiscovering) return;
            syncDiscovering = true;
            Thread thread = new Thread(new Runnable() {
                @Override
                public void run() {
                    DatagramSocket socket = null;
                    WifiManager.MulticastLock lock = null;
                    try {
                        try {
                            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
                            if (wm != null) {
                                lock = wm.createMulticastLock("lingolab-sync");
                                lock.setReferenceCounted(false);
                                lock.acquire();
                            }
                        } catch (Throwable ignored) { /* discovery still works without the lock */ }
                        socket = new DatagramSocket(null);
                        socket.setReuseAddress(true);
                        socket.bind(new InetSocketAddress(SYNC_UDP_PORT));
                        socket.setSoTimeout(1000);
                        long end = System.currentTimeMillis() + Math.max(1500, Math.min(8000, timeoutMs));
                        byte[] buffer = new byte[2048];
                        while (System.currentTimeMillis() < end) {
                            DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                            try {
                                socket.receive(packet);
                            } catch (SocketTimeoutException te) {
                                continue;
                            }
                            String msg = new String(packet.getData(), 0, packet.getLength(), "UTF-8");
                            if (!msg.startsWith("LINGOLAB_SYNC")) continue;
                            int port = 0;
                            try {
                                JSONObject obj = new JSONObject(msg.substring("LINGOLAB_SYNC".length()).trim());
                                port = obj.optInt("port", 0);
                            } catch (Throwable ignored) {
                                port = 0;
                            }
                            if (port > 0) {
                                String host = packet.getAddress().getHostAddress();
                                emitSync("{\"host\":" + JSONObject.quote(host) + ",\"port\":" + port + "}");
                                return;
                            }
                        }
                        emitSync("{\"found\":false}");
                    } catch (Throwable t) {
                        emitSync("{\"found\":false}");
                    } finally {
                        syncDiscovering = false;
                        if (socket != null) {
                            try { socket.close(); } catch (Throwable ignored) { }
                        }
                        if (lock != null && lock.isHeld()) {
                            try { lock.release(); } catch (Throwable ignored) { }
                        }
                    }
                }
            });
            thread.setDaemon(true);
            thread.start();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_INSTALL_PACKAGE) {
            // Coming back from the installer: either the app replaced itself (process restarts)
            // or the learner cancelled — refresh the remote state so the banner can reappear.
            // (an empty message leaves the UI untouched)
            return;
        }
        if (requestCode == REQ_BACKUP_SAVE) {
            if (resultCode != RESULT_OK || data == null || data.getData() == null) {
                emitBackupSaved(false, "cancel");
                return;
            }
            OutputStream out = null;
            try {
                out = getContentResolver().openOutputStream(data.getData(), "wt");
                if (out == null) throw new IOException("no stream");
                out.write(backupJson.getBytes("UTF-8"));
                out.flush();
                emitBackupSaved(true, "");
            } catch (Throwable t) {
                emitBackupSaved(false, "ذخیره‌ی فایل انجام نشد.");
            } finally {
                if (out != null) {
                    try { out.close(); } catch (Throwable ignored) { }
                }
            }
            return;
        }

        if (requestCode == REQ_BACKUP_OPEN) {
            if (resultCode != RESULT_OK || data == null || data.getData() == null) {
                emitBackupPicked(false, "", "cancel");
                return;
            }
            InputStream in = null;
            try {
                in = getContentResolver().openInputStream(data.getData());
                if (in == null) throw new IOException("no stream");
                ByteArrayOutputStream buffer = new ByteArrayOutputStream();
                byte[] chunk = new byte[8192];
                int n;
                int total = 0;
                while ((n = in.read(chunk)) > 0) {
                    total += n;
                    if (total > 4 * 1024 * 1024) throw new IOException("too large");
                    buffer.write(chunk, 0, n);
                }
                String text = new String(buffer.toByteArray(), "UTF-8");
                emitBackupPicked(true, text, "");
            } catch (Throwable t) {
                emitBackupPicked(false, "", "خواندن فایل انجام نشد.");
            } finally {
                if (in != null) {
                    try { in.close(); } catch (Throwable ignored) { }
                }
            }
        }
    }

    private void emitBackupSaved(boolean ok, String message) {
        final String js = "window.__backupSaved(" + ok + "," + JSONObject.quote(message == null ? "" : message) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    private void emitBackupPicked(boolean ok, String text, String message) {
        String body = text == null ? "" : text;
        if (body.length() > 4 * 1024 * 1024) body = "";
        final String js = "window.__backupPicked(" + ok + "," + JSONObject.quote(body) + ","
                + JSONObject.quote(message == null ? "" : message) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    /* ───────── in-app update ───────── */

    /**
     * Opens the system installer for the downloaded APK through ApkProvider
     * (a content:// URI, required on Android 7+).
     */
    boolean installApk(File apk) {
        boolean allowed = true;
        if (Build.VERSION.SDK_INT >= 26) {
            allowed = getPackageManager().canRequestPackageInstalls();
        }
        if (!allowed) {
            // The learner has to switch this on once; without it the installer silently
            // refuses the APK even though the download succeeded.
            try {
                Intent s = new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getPackageName()));
                s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(s);
                emitUpdateFailed("برای نصب: گزینه‌ی «اجازه از این منبع» را روشن کن و دکمه‌ی نصب را دوباره بزن.");
            } catch (Throwable ignored) {
                emitUpdateFailed("اجازه‌ی نصب برنامه را از تنظیمات گوشی روشن کن.");
            }
            return false;
        }
        try {
            Uri uri = ApkProvider.uri();
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(uri, "application/vnd.android.package-archive");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            grantUriPermission("com.android.packageinstaller", uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            grantUriPermission("com.google.android.packageinstaller", uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivityForResult(intent, REQ_INSTALL_PACKAGE);
            return true;
        } catch (Throwable t) {
            emitUpdateFailed("پنجره‌ی نصب باز نشد. فایل در پوشه‌ی حافظه ذخیره شده؛ از تنظیمات گوشی نصبش کن.");
            return false;
        }
    }

    void emitUpdateProgress(int pct) {
        final String js = "window.__updateProgress && window.__updateProgress(" + pct + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    void emitUpdateReady(String version) {
        final String js = "window.__updateReady && window.__updateReady(" + JSONObject.quote(version == null ? "" : version) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    void emitUpdateFailed(String message) {
        final String js = "window.__updateFailed && window.__updateFailed(" + JSONObject.quote(message == null ? "" : message) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    private void emitSync(String json) {
        final String js = "window.__syncFound(" + JSONObject.quote(json) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try { web.evaluateJavascript(js, null); } catch (Throwable ignored) { }
                }
            }
        });
    }

    private void startListening(int id, String lang) {
        if (listening) stopListening();
        sttId = id;
        if (!hasMic()) {
            emitStt(id, null, false, -9);
            sttId = -1;
            return;
        }
        boolean available;
        try {
            available = SpeechRecognizer.isRecognitionAvailable(this);
        } catch (Throwable t) {
            available = false;
        }
        if (!available) {
            emitStt(id, null, false, -2);
            sttId = -1;
            return;
        }
        if (recognizer == null) {
            try {
                recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            } catch (Throwable t) {
                recognizer = null;
            }
        }
        if (recognizer == null) {
            emitStt(id, null, false, -2);
            sttId = -1;
            return;
        }

        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) { }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float rmsdB) { }
            @Override public void onBufferReceived(byte[] buffer) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int eventType, Bundle params) { }

            @Override
            public void onPartialResults(Bundle partialResults) {
                if (!listening) return;
                ArrayList<String> alts = partialResults == null ? null
                        : partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                if (alts == null || alts.isEmpty()) return;
                String text = alts.get(0);
                if (text == null) return;
                text = text.trim();
                if (text.isEmpty()) return;
                sttPartial = text;
                emitSttPartial(sttId, text);
            }

            @Override
            public void onError(int error) {
                if (!listening) return;
                listening = false;
                int id = sttId;
                sttId = -1;
                // A pause after the last word can surface as "no match" even
                // though a good partial guess exists. Keep what was heard.
                if ((error == SpeechRecognizer.ERROR_NO_MATCH
                        || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT
                        || error == 12) && sttPartial != null && !sttPartial.isEmpty()) {
                    ArrayList<String> alts = new ArrayList<String>();
                    alts.add(sttPartial);
                    alts.addAll(lastResults);
                    emitStt(id, alts, true, 0);
                    return;
                }
                emitStt(id, null, false, error);
            }

            @Override
            public void onResults(Bundle results) {
                if (!listening) return;
                listening = false;
                int id = sttId;
                sttId = -1;
                ArrayList<String> alts = results == null ? null
                        : results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                lastResults = alts == null ? new ArrayList<String>() : alts;
                emitStt(id, alts, true, 0);
            }
        });

        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
        /* Multi-word drills need a longer tail: the default engine closes on the
           first short pause, so "pen, bed, top…" would lose everything after the
           first word. Ask for partials and give the learner room between words. */
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1800L);
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 1200L);
        intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        sttPartial = "";
        lastResults = new ArrayList<String>();
        listening = true;
        try {
            recognizer.startListening(intent);
        } catch (Throwable t) {
            listening = false;
            emitStt(id, null, false, -3);
            sttId = -1;
        }
    }

    private void stopListening() {
        listening = false;
        sttId = -1;
        sttPartial = "";
        if (recognizer != null) {
            try {
                recognizer.cancel();
            } catch (Throwable ignored) { }
        }
    }

    private void emitSttPartial(int id, String text) {
        if (id < 0 || text == null || text.isEmpty()) return;
        final String js = "window.__sttPartial && window.__sttPartial(" + id + "," + JSONObject.quote(text) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try {
                        web.evaluateJavascript(js, null);
                    } catch (Throwable ignored) { }
                }
            }
        });
    }

    private void emitStt(int id, ArrayList<String> alts, boolean ok, int error) {
        if (id < 0) return;
        JSONArray arr = new JSONArray();
        if (alts != null) {
            for (int i = 0; i < alts.size() && i < 5; i++) {
                String a = alts.get(i);
                arr.put(a == null ? "" : a);
            }
        }
        final String js = "window.__sttResult(" + id + "," + arr.toString() + "," + ok + "," + error + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) {
                    try {
                        web.evaluateJavascript(js, null);
                    } catch (Throwable ignored) { }
                }
            }
        });
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onStop() {
        super.onStop();
        stopListening();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        stopListening();
        if (recognizer != null) {
            try {
                recognizer.destroy();
            } catch (Throwable ignored) { }
            recognizer = null;
        }
        if (server != null) server.close();
        if (web != null) {
            web.loadUrl("about:blank");
            web.destroy();
            web = null;
        }
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.onDestroy();
    }
}
