import { Plus, Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Ebook } from "@/lib/ebooks";
import { CATEGORY_LABELS } from "@/lib/site";

export function EbookCard({ ebook }: { ebook: Ebook }) {
  const { add, setOpen } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(ebook);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group bg-card border border-border/60 hover:border-gold/60 transition-colors animate-rise overflow-hidden flex flex-col">
      <div className="relative aspect-[3/4] bg-background overflow-hidden">
        <img
          src={ebook.cover}
          alt={ebook.title}
          loading="lazy"
          onError={(e) => ((e.currentTarget as HTMLImageElement).src = "/ebook-1.jpg")}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[10px] tracking-[0.2em] uppercase text-gold-deep font-semibold">
          {CATEGORY_LABELS[ebook.category] ?? ebook.category}
          {ebook.purchaseUrl ? " · Kindle ebook" : ` · Ebook${ebook.pages ? ` · ${ebook.pages} pages` : ""}`}
        </p>
        <h3 className="font-display text-xl mt-2 leading-tight">{ebook.title}</h3>
        {ebook.subtitle && <p className="text-sm text-muted-foreground mt-1">{ebook.subtitle}</p>}
        <p className="text-sm text-foreground/70 mt-3 line-clamp-3 flex-1">{ebook.description}</p>

        {ebook.purchaseUrl ? (
          <div className="mt-5 pt-4 border-t border-border/60">
            <a
              href={ebook.purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground hover:bg-gold-deep text-xs font-bold tracking-[0.14em] uppercase px-4 py-3 transition-colors"
            >
              Get it on Amazon <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="mt-5 pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="font-display text-lg text-gold">{ebook.isFree ? "FREE" : `£${ebook.price}`}</p>
            <button
              onClick={handleAdd}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-foreground/95 text-background hover:bg-gold hover:text-primary-foreground text-xs font-bold tracking-[0.14em] uppercase px-4 py-3 transition-colors"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Added
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" /> Add
                </>
              )}
            </button>
          </div>
        )}
        {added && (
          <button
            onClick={() => setOpen(true)}
            className="mt-3 text-[11px] tracking-[0.16em] uppercase text-gold hover:text-gold-deep self-end"
          >
            View cart →
          </button>
        )}
      </div>
    </article>
  );
}
