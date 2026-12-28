package app.athar.mobile;

import android.os.Bundle;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import app.athar.mobile.journal.AtharJournalPlugin;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AtharWidgetPlugin.class);
        registerPlugin(AtharJournalPlugin.class);
        registerPlugin(AtharNativePlugin.class);
        super.onCreate(savedInstanceState);
        final Bridge bridge = getBridge();
        if (bridge == null) return;
        // Recitation moves from ayah to ayah on its own; let the WebView start each file without a new tap.
        try { bridge.getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false); } catch (Exception ignored) {}
        bridge.setWebViewClient(new BridgeWebViewClient(bridge) {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                WebResourceResponse r = RemotePacks.serve(getApplicationContext(), request);
                return r != null ? r : super.shouldInterceptRequest(view, request);
            }
        });
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) {
                WebResourceResponse r = RemotePacks.serve(getApplicationContext(), request);
                return r != null ? r : bridge.getLocalServer().shouldInterceptRequest(request);
            }
        });
    }
}
