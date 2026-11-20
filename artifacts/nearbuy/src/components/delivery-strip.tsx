import { Truck } from "lucide-react";

// Slim announcement under the rotating top bar on the home page, visible to everyone.
// Only keep it live while the "Lead City University" delivery area in the admin
// Delivery Areas panel is active with a fee of 0.
export default function DeliveryStrip() {
  return (
    <div className="bg-secondary text-primary border-b border-border text-center py-2.5 px-4 shrink-0">
      <p className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-black tracking-tight">
        <Truck className="w-4 h-4 shrink-0" />
        <span>FREE DELIVERY to Lead City University</span>
      </p>
    </div>
  );
}
