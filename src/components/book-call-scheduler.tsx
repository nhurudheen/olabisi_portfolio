import { useMemo, useState } from "react";
import { Loader2, X, ChevronLeft, ChevronRight, Clock, Video, CalendarDays, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ROGE_SUBJECT } from "@/lib/site";

type Props = {
  onClose: () => void;
  subject?: string;
};

const SLOT_TIMES = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isAvailable(d: Date) {
  const today = startOfDay(new Date());
  const day = d.getDay();
  return d >= today && day !== 0 && day !== 6;
}

export function BookCallScheduler({ onClose, subject = ROGE_SUBJECT }: Props) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    notes: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timeZone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "your local time";
    } catch {
      return "your local time";
    }
  }, []);

  const monthLabel = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const canGoPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const out: (Date | null)[] = [];
    for (let i = 0; i < offset; i++) out.push(null);
    for (let d = 1; d <= total; d++) out.push(new Date(month.getFullYear(), month.getMonth(), d));
    return out;
  }, [month]);

  const dateLabel = selectedDate
    ? selectedDate.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const pickDate = (d: Date) => {
    if (!isAvailable(d)) return;
    setSelectedDate(d);
    setTime(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !time) return;
    setError(null);
    setBusy(true);
    const message = [
      "Booking request",
      `Date: ${dateLabel}`,
      `Time: ${time} (${timeZone})`,
      form.organisation && `Organisation: ${form.organisation}`,
      form.notes && `Notes: ${form.notes}`,
    ]
      .filter(Boolean)
      .join("\n");
    const { error: insertError } = await supabase.from("messages").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject,
      message,
    });
    setBusy(false);
    if (insertError) {
      setError("Something went wrong. Please try again, or email directly.");
      return;
    }
    setStep(3);
  };

  const inputClass =
    "w-full bg-background border border-border focus:border-gold outline-none px-3.5 py-3 text-sm";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book a call"
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-background border border-border shadow-2xl"
        style={{ animation: "rise 0.3s ease both" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-[260px_1fr]">
          {/* Left panel */}
          <div className="bg-navy text-white p-6 sm:p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between md:block">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-teal">ROGE</p>
              <button
                onClick={onClose}
                aria-label="Close booking"
                className="md:hidden h-8 w-8 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/50 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div>
              <h2 className="font-display text-2xl leading-tight text-white">Book a call</h2>
              <p className="text-sm text-rsoft mt-2 leading-relaxed">
                {subject === ROGE_SUBJECT
                  ? "Tell us which AI tools your team uses and what prompted the question."
                  : "Share a few details about your business and what you want to work on."}
              </p>
            </div>
            <ul className="space-y-2.5 text-sm text-rsoft mt-1">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-teal shrink-0" /> 20 minutes, free
              </li>
              <li className="flex items-center gap-2.5">
                <Video className="h-4 w-4 text-teal shrink-0" /> Online call
              </li>
              <li className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 text-teal shrink-0" /> Pick a date and time
              </li>
            </ul>
            <p className="text-xs text-rsoft/80 mt-auto leading-relaxed">
              You will get a reply within two business days to confirm the call.
            </p>
          </div>

          {/* Right panel */}
          <div className="p-5 sm:p-7 relative">
            <button
              onClick={onClose}
              aria-label="Close booking"
              className="hidden md:inline-flex absolute top-5 right-5 h-8 w-8 items-center justify-center rounded-full border border-border hover:border-gold hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>

            {step === 3 ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <div className="h-14 w-14 rounded-full border border-gold text-gold mx-auto flex items-center justify-center">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl mt-5">Booking request sent</h3>
                <p className="text-sm text-foreground/70 mt-3 leading-relaxed">
                  {dateLabel} at {time} ({timeZone}). I will reply within two business days to confirm
                  the call.
                </p>
                <button
                  onClick={onClose}
                  className="mt-7 inline-flex items-center justify-center bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-6 py-3.5 hover:bg-gold-deep"
                >
                  Done
                </button>
              </div>
            ) : step === 1 ? (
              <div>
                <div className="flex items-center justify-between gap-3 pr-10">
                  <div>
                    <p className="eyebrow">Select a date and time</p>
                    <p className="text-xs text-muted-foreground mt-1">Times shown in {timeZone}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-[1fr_170px] gap-6 mt-5">
                  {/* Calendar */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <button
                        type="button"
                        onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                        disabled={!canGoPrev}
                        aria-label="Previous month"
                        className="h-8 w-8 inline-flex items-center justify-center border border-border hover:border-gold disabled:opacity-30 disabled:hover:border-border"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <p className="font-display text-lg">{monthLabel}</p>
                      <button
                        type="button"
                        onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                        aria-label="Next month"
                        className="h-8 w-8 inline-flex items-center justify-center border border-border hover:border-gold"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-wider text-muted-foreground">
                      {WEEKDAYS.map((w) => (
                        <span key={w} className="py-1">{w}</span>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 mt-1">
                      {cells.map((d, i) => {
                        if (!d) return <span key={`empty-${i}`} />;
                        const available = isAvailable(d);
                        const selected = selectedDate && isSameDay(d, selectedDate);
                        return (
                          <button
                            key={d.toISOString()}
                            type="button"
                            disabled={!available}
                            onClick={() => pickDate(d)}
                            aria-pressed={selected || undefined}
                            className={`h-10 sm:h-11 text-sm rounded-sm transition-colors ${
                              selected
                                ? "bg-gold text-primary-foreground font-semibold"
                                : available
                                  ? "hover:bg-gold/15 hover:text-gold text-foreground"
                                  : "text-muted-foreground/35 cursor-not-allowed"
                            }`}
                          >
                            {d.getDate()}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-3">
                      {selectedDate ? selectedDate.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : "Time"}
                    </p>
                    {!selectedDate ? (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Pick an available day first.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 max-h-72 overflow-y-auto pr-1">
                        {SLOT_TIMES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTime(t)}
                            className={`px-3 py-2.5 border text-sm transition-colors ${
                              time === t
                                ? "border-gold bg-gold/15 text-gold font-semibold"
                                : "border-border hover:border-gold"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground">
                    {selectedDate && time
                      ? `${dateLabel} at ${time}`
                      : "Choose a date and time to continue."}
                  </p>
                  <button
                    type="button"
                    disabled={!selectedDate || !time}
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-6 py-3.5 hover:bg-gold-deep disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <p className="eyebrow">Your details</p>
                <div className="mt-3 bg-card border border-gold/30 px-4 py-3 text-sm flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-gold" /> {dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gold" /> {time} ({timeZone})
                  </span>
                </div>
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="eyebrow block mb-2">Name</label>
                    <input
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-2">Email</label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="eyebrow block mb-2">Organisation (optional)</label>
                  <input
                    autoComplete="organization"
                    value={form.organisation}
                    onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="mt-4">
                  <label className="eyebrow block mb-2">What would you like to discuss?</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className={inputClass}
                  />
                </div>
                {error && <p className="text-sm text-destructive mt-3">{error}</p>}
                <div className="mt-6 pt-5 border-t border-border/60 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs tracking-[0.14em] uppercase text-muted-foreground hover:text-gold inline-flex items-center gap-1.5"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Change date or time
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-6 py-3.5 hover:bg-gold-deep disabled:opacity-60"
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                    Confirm booking
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
