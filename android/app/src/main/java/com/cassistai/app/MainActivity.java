package com.cassistai.app;

import android.app.Activity;
import android.Manifest;
import android.app.DownloadManager;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.provider.ContactsContract;
import android.webkit.JavascriptInterface;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.HashSet;
import java.util.Set;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.view.KeyEvent;
import android.webkit.CookieManager;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.graphics.Color;
import android.os.Build;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;

/**
 * cAssistAI for Android: opens the online cAssistAI (APP_URL) in a WebView.
 * The panel itself comes from the server, so app updates are rarely needed.
 */
public class MainActivity extends Activity {
    private static final int FILE_REQUEST = 1;
    private static final int CONTACTS_REQUEST = 2;
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private final Uri home = Uri.parse(BuildConfig.APP_URL);

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        // The panel starts below the clock/battery bar and above the keyboard
        // and the navigation buttons (Android 15 draws apps behind them).
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#F7F8FA"));
        root.addView(web);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.ime() | WindowInsets.Type.displayCutout());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft(); t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight(); b = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(l, t, r, b);
            // Used up here: the page must not add the same space again
            // (the bottom menu was going up twice the navigation bar).
            return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : insets.consumeSystemWindowInsets();
        });
        // Dark clock/battery icons on the light background.
        getWindow().setStatusBarColor(Color.parseColor("#F7F8FA"));
        getWindow().setNavigationBarColor(Color.WHITE);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) c.setSystemBarsAppearance(
                    WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                    WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
        } else {
            int flags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (Build.VERSION.SDK_INT >= 26) flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            root.setSystemUiVisibility(flags);
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        // The panel fits the screen: no pinch zoom and the same text size on
        // every phone, so pages do not jump around.
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " cAssistAIApp/" + BuildConfig.VERSION_NAME);

        // Stay logged in between openings.
        CookieManager cookies = CookieManager.getInstance();
        cookies.setAcceptCookie(true);
        cookies.setAcceptThirdPartyCookies(web, true);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                // The panel stays in the app; anything else (WhatsApp links,
                // Google sign-in, maps) opens in the phone's own apps.
                if (home.getHost() != null && home.getHost().equals(url.getHost())) return false;
                openOutside(url);
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) showOffline();
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                CookieManager.getInstance().flush();
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            // Excel import and other file fields.
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                try {
                    startActivityForResult(params.createIntent(), FILE_REQUEST);
                } catch (ActivityNotFoundException e) {
                    fileCallback = null;
                    Toast.makeText(MainActivity.this, "Nenhum app para escolher arquivos.", Toast.LENGTH_LONG).show();
                    return false;
                }
                return true;
            }
        });

        // Spreadsheet template downloads go to the phone's Downloads folder.
        web.setDownloadListener((url, userAgent, contentDisposition, mimeType, length) -> {
            try {
                DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
                String name = URLUtil.guessFileName(url, contentDisposition, mimeType);
                req.addRequestHeader("Cookie", CookieManager.getInstance().getCookie(url));
                req.addRequestHeader("User-Agent", userAgent);
                req.setMimeType(mimeType);
                req.setTitle(name);
                req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
                ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(req);
                Toast.makeText(this, "Baixando " + name, Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                openOutside(Uri.parse(url));
            }
        });

        web.addJavascriptInterface(new Bridge(), "CassistNative");

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(BuildConfig.APP_URL);
    }

    /** Lets the panel ask for the phone's contacts (only with permission). */
    private class Bridge {
        @JavascriptInterface
        public void pickContacts() {
            runOnUiThread(() -> {
                if (!onOurSite()) return;
                if (checkSelfPermission(Manifest.permission.READ_CONTACTS) == PackageManager.PERMISSION_GRANTED) {
                    sendContacts();
                } else {
                    requestPermissions(new String[] {Manifest.permission.READ_CONTACTS}, CONTACTS_REQUEST);
                }
            });
        }

        @JavascriptInterface
        public String version() {
            return BuildConfig.VERSION_NAME;
        }
    }

    private boolean onOurSite() {
        String current = web.getUrl();
        return current != null && home.getHost() != null && home.getHost().equals(Uri.parse(current).getHost());
    }

    // Contacts stay on the phone: the list goes only to the page, and the
    // page sends to the server just the ones the owner marks.
    private void sendContacts() {
        new Thread(() -> {
            JSONArray list = new JSONArray();
            Set<String> seen = new HashSet<>();
            String[] fields = {
                ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
                ContactsContract.CommonDataKinds.Phone.NUMBER,
            };
            try (Cursor c = getContentResolver().query(
                    ContactsContract.CommonDataKinds.Phone.CONTENT_URI, fields, null, null,
                    ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME + " ASC")) {
                while (c != null && c.moveToNext() && list.length() < 5000) {
                    String name = c.getString(0), number = c.getString(1);
                    if (number == null) continue;
                    String key = number.replaceAll("[^0-9+]", "");
                    if (key.length() < 8 || !seen.add(key)) continue;
                    JSONObject o = new JSONObject();
                    o.put("name", name == null ? "" : name);
                    o.put("phone", number);
                    list.put(o);
                }
            } catch (Exception e) {
                list = new JSONArray();
            }
            String json = list.toString();
            runOnUiThread(() -> web.evaluateJavascript(
                    "window.__cassistContacts && window.__cassistContacts(" + json + ")", null));
        }).start();
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        if (requestCode == CONTACTS_REQUEST) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) sendContacts();
            else web.evaluateJavascript("window.__cassistContacts && window.__cassistContacts(null)", null);
            return;
        }
        super.onRequestPermissionsResult(requestCode, permissions, results);
    }

    private void openOutside(Uri url) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, url));
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "Não foi possível abrir o link.", Toast.LENGTH_SHORT).show();
        }
    }

    private void showOffline() {
        String page = "<html><head><meta name='viewport' content='width=device-width,initial-scale=1'></head>"
                + "<body style='font-family:sans-serif;text-align:center;padding:40px 24px;color:#51345D'>"
                + "<h2>Sem conexão</h2><p>Verifique a internet e tente de novo.</p>"
                + "<button style='padding:12px 24px;border:0;border-radius:8px;background:#51345D;color:#fff;font-size:16px' "
                + "onclick=\"location.href='" + BuildConfig.APP_URL + "'\">Tentar de novo</button></body></html>";
        web.loadDataWithBaseURL(BuildConfig.APP_URL, page, "text/html", "UTF-8", null);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_REQUEST && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data));
            fileCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        CookieManager.getInstance().flush();
    }
}
