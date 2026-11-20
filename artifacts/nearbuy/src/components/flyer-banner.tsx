import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// People who scan one of KAT's street flyers ("I HAVE PROOF" / "...with her") land on
// the site with ?utm_source=proof or ?utm_source=her. They get this one-time reveal,
// plus the free-delivery announcement for Lead City University.
// Everyone else never sees it.
const FLYER_SOURCES = ["proof", "her"];
const SEEN_KEY = "kat_flyer_banner_seen";

export default function FlyerBanner() {
  const [open, setOpen] = useState(false);

  // Runs once, on the landing URL, so moving around the app doesn't re-trigger it.
  useEffect(() => {
    let source: string | null = null;
    try {
      source = new URLSearchParams(window.location.search).get("utm_source");
    } catch {
      return;
    }
    if (!source || !FLYER_SOURCES.includes(source)) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* private mode: just show it */
    }
    setOpen(true);
  }, []);

  if (!open) return null;

  const close = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  return (
    <div className="fixed z-[70] inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] px-3 flex justify-center pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-auto relative w-full max-w-md rounded-3xl bg-primary text-primary-foreground shadow-2xl p-5 animate-in fade-in slide-in-from-top-4 duration-300"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 p-1 rounded-full opacity-80 hover:opacity-100"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-2xl font-extrabold pr-8">busted 😌</p>
        <p className="text-sm leading-relaxed mt-1 opacity-95">but the proof is real: we're the best.</p>

        <div className="mt-4 rounded-2xl bg-background text-foreground p-4 text-center">
          <p className="text-3xl font-black tracking-tight text-primary leading-none">FREE DELIVERY</p>
          <p className="text-sm font-semibold mt-1.5">to Lead City University 🎓</p>
        </div>

        <Button variant="secondary" className="w-full rounded-full h-11 text-sm font-bold mt-4" onClick={close}>
          show me the proof
        </Button>
      </div>
    </div>
  );
}
