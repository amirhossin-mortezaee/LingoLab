package ir.lingolab.app;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/**
 * Minimal androidx-free ContentProvider that exposes one cached APK to the system
 * installer. Only the "updates/current.apk" path is served, and Android 7+ gets a
 * content:// URI with a temporary read grant from the calling activity.
 */
public final class ApkProvider extends ContentProvider {
    static final String AUTHORITY = "ir.lingolab.app.fileprovider";
    static final String APK_NAME = "current.apk";

    static Uri uri() {
        return Uri.parse("content://" + AUTHORITY + "/" + APK_NAME);
    }

    private File apk() {
        return new File(getContext().getCacheDir(), "updates/" + APK_NAME);
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (uri == null || !APK_NAME.equals(uri.getLastPathSegment())) throw new FileNotFoundException("not found");
        File f = apk();
        if (!f.exists() || f.length() < 1024) throw new FileNotFoundException("missing apk");
        return ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        File f = apk();
        String[] cols = projection != null ? projection : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor c = new MatrixCursor(cols, 1);
        Object[] row = new Object[cols.length];
        for (int i = 0; i < cols.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(cols[i])) row[i] = "LingoLab.apk";
            else if (OpenableColumns.SIZE.equals(cols[i])) row[i] = f.length();
            else row[i] = null;
        }
        c.addRow(row);
        return c;
    }

    @Override
    public String getType(Uri uri) {
        return "application/vnd.android.package-archive";
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) {
        return 0;
    }
}
