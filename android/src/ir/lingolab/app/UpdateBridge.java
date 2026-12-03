package ir.lingolab.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.AsyncTask;
import android.util.Log;
import android.webkit.JavascriptInterface;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Downloads a newer LingoLab.apk from GitHub Releases and hands it to the system
 * package installer. Everything here is user-initiated: the web layer only calls
 * download() after the learner taps the update button.
 */
final class UpdateBridge {
    private static final String TAG = "LingoLabUpdate";
    private final MainActivity activity;
    private volatile boolean downloading;

    UpdateBridge(MainActivity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public int versionCode() {
        try {
            return activity.getPackageManager().getPackageInfo(activity.getPackageName(), 0).versionCode;
        } catch (Throwable t) {
            return 0;
        }
    }

    @JavascriptInterface
    public String versionName() {
        try {
            return activity.getPackageManager().getPackageInfo(activity.getPackageName(), 0).versionName;
        } catch (Throwable t) {
            return "";
        }
    }

    /** @param apkUrl direct asset URL from version.json; @param fallbackUrl release page. */
    @JavascriptInterface
    public boolean download(final String apkUrl, final String fallbackUrl, final String version) {
        if (downloading) return false;
        if (apkUrl == null || apkUrl.trim().isEmpty()) {
            openInBrowser(fallbackUrl);
            return false;
        }
        downloading = true;
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                new DownloadTask(apkUrl.trim(), fallbackUrl, version).execute();
            }
        });
        return true;
    }

    private void openInBrowser(String url) {
        if (url == null || url.trim().isEmpty()) return;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url.trim()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(i);
        } catch (Throwable ignored) { }
    }

    private final class DownloadTask extends AsyncTask<Void, Integer, File> {
        private final String url;
        private final String fallback;
        private final String version;
        private String error = "";

        DownloadTask(String url, String fallback, String version) {
            this.url = url;
            this.fallback = fallback;
            this.version = version == null ? "" : version;
        }

        @Override
        protected File doInBackground(Void... ignored) {
            HttpURLConnection conn = null;
            InputStream in = null;
            OutputStream out = null;
            File tmp = null;
            try {
                File dir = new File(activity.getCacheDir(), "updates");
                if (!dir.exists() && !dir.mkdirs()) throw new Exception("cache dir");
                tmp = new File(dir, ApkProvider.APK_NAME + ".part");
                if (tmp.exists() && !tmp.delete()) throw new Exception("old file");

                conn = (HttpURLConnection) new URL(url).openConnection();
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(30000);
                conn.setInstanceFollowRedirects(true);
                conn.setRequestProperty("User-Agent", "LingoLab");
                conn.setRequestProperty("Accept", "application/octet-stream");
                int status = conn.getResponseCode();
                if (status >= 400) throw new Exception("http " + status);
                int total = conn.getContentLength();
                in = new BufferedInputStream(conn.getInputStream(), 32768);
                out = new FileOutputStream(tmp);
                byte[] buf = new byte[32768];
                long got = 0;
                int lastPct = -1;
                int n;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n);
                    got += n;
                    if (total > 0) {
                        int pct = (int) (got * 100 / total);
                        if (pct != lastPct) { lastPct = pct; publishProgress(pct); }
                    }
                }
                out.flush();
                out.close();
                out = null;
                in.close();
                in = null;

                if (got < 1024) throw new Exception("short file");
                File apk = new File(dir, ApkProvider.APK_NAME);
                if (apk.exists() && !apk.delete()) throw new Exception("old apk");
                if (!tmp.renameTo(apk)) throw new Exception("rename");
                return apk;
            } catch (Throwable t) {
                error = t.getMessage() == null ? "download" : t.getMessage();
                return null;
            } finally {
                try { if (out != null) out.close(); } catch (Throwable ignoredClose) { }
                try { if (in != null) in.close(); } catch (Throwable ignoredStream) { }
                if (conn != null) conn.disconnect();
                if (tmp != null && tmp.exists()) tmp.delete();
            }
        }

        @Override
        protected void onProgressUpdate(Integer... values) {
            activity.emitUpdateProgress(values.length > 0 ? values[0] : 0);
        }

        @Override
        protected void onPostExecute(File apk) {
            downloading = false;
            if (apk == null) {
                Log.w(TAG, "update download failed: " + error);
                if (fallback != null && !fallback.trim().isEmpty()) {
                    openInBrowser(fallback);
                    activity.emitUpdateFailed("دانلود مستقیم نشد؛ صفحه‌ی دانلود باز شد.");
                } else {
                    activity.emitUpdateFailed("دانلود نسخه‌ی جدید انجام نشد. اتصال اینترنت را چک کن.");
                }
                return;
            }
            activity.emitUpdateReady(version);
            if (!activity.installApk(apk)) {
                openInBrowser(fallback);
            }
        }
    }
}
