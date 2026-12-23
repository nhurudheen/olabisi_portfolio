import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { subscribeToCommunity } from "@/lib/blog";

type Variant = "band" | "box" | "footer";

const COPY = {
  heading: "Join my community",
  text: "Get updates and new blog posts on AI governance and running a well-controlled business, straight to your inbox. It's free.",
};

export function CommunitySignup({ variant = "box" }: { variant?: Variant }) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    const res = await subscribeToCommunity(firstName, email);
    setBusy(false);
    if (!res.ok) {
      toast.error("Sign-ups are not open yet. Please try again later.");
      return;
    }
    toast.success(res.already ? "You're already on the list." : "You're on the list. Thank you.");
    setFirstName("");
    setEmail("");
  };

  if (variant === "footer") {
    return (
      <form onSubmit={submit} className="mt-5 max-w-sm space-y-2.5">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-gold">Join my community</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            aria-label="First name"
            className="w-full bg-background border border-border focus:border-gold outline-none px-3 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            aria-label="Email"
            className="w-full bg-background border border-border focus:border-gold outline-none px-3 py-2.5 text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-[11px] tracking-[0.16em] uppercase px-4 py-2.5 hover:bg-gold-deep disabled:opacity-60"
          >
            {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Join free
          </button>
          <Link to="/privacy" className="text-[11px] text-muted-foreground hover:text-gold underline underline-offset-2">
            Privacy notice
          </Link>
        </div>
      </form>
    );
  }

  const isBand = variant === "band";

  return (
    <div
      className={
        isBand
          ? "bg-card border-y border-gold/30"
          : "bg-card border border-border/70"
      }
    >
      <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${isBand ? "py-16" : "py-8 sm:py-10"} ${isBand ? "grid md:grid-cols-2 gap-8 md:items-center" : ""}`}>
        <div className={isBand ? "" : "mb-5"}>
          <p className="eyebrow">Newsletter</p>
          <h2 className={`font-display mt-3 leading-tight ${isBand ? "text-3xl md:text-4xl" : "text-2xl"}`}>
            {COPY.heading}
          </h2>
          <p className="text-foreground/70 mt-3 max-w-lg leading-relaxed">{COPY.text}</p>
        </div>
        <form onSubmit={submit} className={isBand ? "" : ""}>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              aria-label="First name"
              className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3.5 text-sm"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              aria-label="Email"
              className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-7 py-3.5 hover:bg-gold-deep transition-colors disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Join free
          </button>
          <p className="text-xs text-muted-foreground mt-3">
            No spam. Unsubscribe at any time.{" "}
            <Link to="/privacy" className="text-gold hover:text-gold-deep underline underline-offset-2">
              Read the privacy notice
            </Link>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
