import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/roge", label: "ROGE" },
  { to: "/#work", label: "Work with me" },
  { to: "/blog", label: "Blog" },
  { to: "/shop", label: "Ebooks" },
  { to: "/about", label: "About" },
] as const;

export function SiteNav() {
  const { count, setOpen } = useCart();
  const { pathname } = useLocation();
  const [mobile, setMobile] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 min-h-16 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-lg tracking-tight">
            Olabisi <span className="text-gold">Olaigbe</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`transition-colors ${
                pathname === l.to ? "text-gold" : "text-foreground/75 hover:text-gold"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open cart"
            className="relative inline-flex items-center justify-center h-10 w-10 rounded-full border border-border hover:border-gold hover:text-gold transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-gold text-primary-foreground text-[10px] font-bold inline-flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 border border-foreground/30 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            Contact
          </Link>
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border"
            onClick={() => setMobile((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="md:hidden border-t border-border/60 px-5 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMobile(false)}
              className="block text-sm text-foreground/80 hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobile(false)}
            className="w-full text-center bg-gold text-primary-foreground text-xs font-semibold tracking-[0.14em] uppercase py-3.5"
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
