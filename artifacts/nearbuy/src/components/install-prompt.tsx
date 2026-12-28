import { useEffect, useState } from "react";

// Captured at load time: the browser can fire this before React mounts.
let deferred: any = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferred = e;
  window.dispatchEvent(new Event("kat-installable"));
});

const KEY = "kat-install-dismissed";

export function InstallPrompt() {
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const installed =
    window.matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone;
  const [ready, setReady] = useState(Boolean(deferred) || isIOS);
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
  });

  useEffect(() => {
    const on = () => setReady(true);
    window.addEventListener("kat-installable", on);
    return () => window.removeEventListener("kat-installable", on);
  }, []);

  if (installed || hidden || !ready) return null;

  const dismiss = () => {
    try { localStorage.setItem(KEY, "1"); } catch {}
    setHidden(true);
  };
  const install = async () => {
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    dismiss();
  };

  return (
    <div className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-md flex items-center gap-3 rounded-2xl border border-border bg-background p-3 shadow-lg">
      <img src="/web-app-manifest-192x192.png" alt="" className="h-10 w-10 rounded-xl" />
      <p className="flex-1 text-sm">
        {deferred ? "Get the KAT app on your phone" : "Install KAT: tap Share, then Add to Home Screen"}
      </p>
      {deferred && (
        <button onClick={install} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Install
        </button>
      )}
      <button onClick={dismiss} aria-label="Close" className="px-1 text-muted-foreground">✕</button>
    </div>
  );
}
