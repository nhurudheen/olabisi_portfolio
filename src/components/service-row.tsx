import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatPrice, type Service } from "@/lib/services";
import { ServiceBookingModal } from "@/components/service-card";

export function ServiceRow({ service, compact = false }: { service: Service; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-t border-sandline">
        <div className="flex-1 min-w-0">
          <p className={`font-display text-[#14110E] leading-snug ${compact ? "text-base" : "text-lg"}`}>
            {service.title}
          </p>
          {!compact && service.description && (
            <p className="text-sm text-sandmuted mt-1 leading-relaxed">{service.description}</p>
          )}
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <span className={`font-display text-[#14110E] whitespace-nowrap ${compact ? "text-base" : "text-xl"}`}>
            {formatPrice(service)}
          </span>
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 bg-[#14110E] text-white text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2.5 hover:bg-brown transition-colors"
          >
            Book <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
      {open && <ServiceBookingModal service={service} onClose={() => setOpen(false)} />}
    </>
  );
}
