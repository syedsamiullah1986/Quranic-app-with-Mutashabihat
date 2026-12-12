package com.sai.quran;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.media.AudioManager;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.JavascriptInterface;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.ArrayList;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/* The Quran study app: a full-screen WebView of the web app (works offline once loaded, via its service worker). */
public class MainActivity extends Activity {
    static final String HOME = "https://syedsamiullah1986.github.io/Quranic-app-with-Mutashabihat/";
    WebView web;
    PermissionRequest pending;
    SpeechRecognizer sr; boolean srOn = false; String srLang = "ar-SA"; boolean srMuted = false;

    /* Native Android speech recognition for the "recite" feature (WebView has no Web Speech API). */
    class Bridge {
        @JavascriptInterface public boolean available() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }
        @JavascriptInterface public void start(String lang) { runOnUiThread(() -> srStart(lang)); }
        @JavascriptInterface public void stop() { runOnUiThread(() -> srStop(true)); }
    }
    void js(String type, Object data) {
        try { JSONObject o = new JSONObject(); o.put("type", type); o.put("data", data);
            final String code = "window.__QASR&&window.__QASR(" + o.toString() + ")";
            runOnUiThread(() -> web.evaluateJavascript(code, null)); } catch (Exception e) { }
    }
    void mute(boolean m) {
        try { AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
            int d = m ? AudioManager.ADJUST_MUTE : AudioManager.ADJUST_UNMUTE;
            if (m == srMuted) return; srMuted = m;
            am.adjustStreamVolume(AudioManager.STREAM_NOTIFICATION, d, 0);
            am.adjustStreamVolume(AudioManager.STREAM_SYSTEM, d, 0);
        } catch (Exception e) { }
    }
    void srStart(String lang) {
        if (lang != null && !lang.isEmpty()) srLang = lang;
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 8); return; }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { js("error", "unavailable"); return; }
        srOn = true; mute(true);
        if (sr == null) {
            sr = SpeechRecognizer.createSpeechRecognizer(this);
            sr.setRecognitionListener(new RecognitionListener() {
                public void onReadyForSpeech(Bundle p) { js("ready", ""); }
                public void onBeginningOfSpeech() { }
                public void onRmsChanged(float v) { }
                public void onBufferReceived(byte[] b) { }
                public void onEndOfSpeech() { }
                public void onEvent(int t, Bundle p) { }
                public void onPartialResults(Bundle p) { send(p, false); }
                public void onResults(Bundle p) { send(p, true); again(); }
                public void onError(int e) {
                    if (e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) { js("error", "not-allowed"); srStop(true); return; }
                    if (e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT || e == SpeechRecognizer.ERROR_SERVER) js("error", "network");
                    again();
                }
            });
        }
        listen();
    }
    void send(Bundle p, boolean fin) {
        ArrayList<String> r = p.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (r == null || r.isEmpty()) return;
        JSONArray a = new JSONArray(); for (String x : r) a.put(x);
        js(fin ? "final" : "partial", a);
    }
    void again() { if (srOn) web.postDelayed(() -> { if (srOn) listen(); }, 60); }
    void listen() {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, srLang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        if (!online()) i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 4000);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 4000);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 15000);
        try { sr.cancel(); sr.startListening(i); } catch (Exception e) { js("error", "start"); }
    }
    boolean online() {
        try { ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            NetworkCapabilities nc = cm.getNetworkCapabilities(cm.getActiveNetwork());
            return nc != null && nc.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
        } catch (Exception e) { return true; }
    }
    void srStop(boolean notify) {
        srOn = false;
        if (sr != null) { try { sr.cancel(); } catch (Exception e) { } }
        web.postDelayed(() -> mute(false), 400);
        if (notify) js("end", "");
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " QuranApp");
        web.addJavascriptInterface(new Bridge(), "QA");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (u.toString().startsWith(HOME)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(final PermissionRequest req) {
                runOnUiThread(() -> {
                    for (String r : req.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) {
                            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                                req.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                            } else { pending = req; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 7); }
                            return;
                        }
                    }
                    req.deny();
                });
            }
        });
        if (b != null) web.restoreState(b); else web.loadUrl(HOME);
    }

    @Override public void onRequestPermissionsResult(int code, String[] p, int[] g) {
        if (code == 8) { if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) srStart(srLang); else js("error", "not-allowed"); return; }
        if (code == 7 && pending != null) {
            if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) pending.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else pending.deny();
            pending = null;
        }
    }
    @Override protected void onPause() { super.onPause(); if (srOn) srStop(true); }
    @Override protected void onDestroy() { if (sr != null) sr.destroy(); mute(false); super.onDestroy(); }
    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
}
