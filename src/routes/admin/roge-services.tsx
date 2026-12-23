import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { ShieldCheck, Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/data-table";
import { SummaryCard } from "./dashboard";
import { toast } from "sonner";

type RogeServiceRow = {
  id: string;
  title: string;
  description: string;
  price_label: string | null;
  sort_order: number;
  is_published: boolean;
};

export default function AdminRogeServices() {
  const qc = useQueryClient();
  const { data: services = [], isError } = useQuery({
    queryKey: ["admin", "roge-services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("roge_services")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as RogeServiceRow[];
    },
    retry: false,
  });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RogeServiceRow | null>(null);

  const remove = async (id: string) => {
    if (!confirm("Delete this ROGE service?")) return;
    const { error } = await supabase.from("roge_services").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin", "roge-services"] });
    qc.invalidateQueries({ queryKey: ["roge-services"] });
  };

  const cols: Column<RogeServiceRow>[] = [
    { key: "sn", header: "S/N", render: (row) => services.findIndex((item) => item.id === row.id) + 1 },
    { key: "title", header: "Title" },
    { key: "description", header: "Description", render: (r) => <span className="text-xs text-muted-foreground">{r.description}</span>, csv: (r) => r.description },
    { key: "price_label", header: "Format / duration", render: (r) => r.price_label || "—" },
    { key: "sort_order", header: "Order" },
    { key: "is_published", header: "Published", render: (r) => (r.is_published ? "Yes" : "Hidden") },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex gap-2">
          <button onClick={() => { setEditing(r); setOpen(true); }} className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-gold hover:text-gold"><Pencil className="h-3.5 w-3.5" /></button>
          <button onClick={() => remove(r.id)} className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <SummaryCard icon={ShieldCheck} label="ROGE Services" value={services.length} />
        <SummaryCard icon={ShieldCheck} label="Published" value={services.filter((s) => s.is_published).length} />
        <SummaryCard icon={ShieldCheck} label="Shown on ROGE page" value="No prices" />
      </div>
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <div>
          <h2 className="font-display text-xl">ROGE services</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Shown on the home page card (with the format line) and on the ROGE page (with no prices).
          </p>
        </div>
        {!isError && (
          <button onClick={() => { setEditing(null); setOpen(true); }} className="inline-flex items-center gap-2 bg-gold text-primary-foreground text-xs tracking-[0.16em] uppercase font-semibold px-4 py-2.5 hover:bg-gold-deep">
            <Plus className="h-4 w-4" /> Add service
          </button>
        )}
      </div>
      {isError ? (
        <div className="bg-destructive/10 border border-destructive/30 text-sm p-5 rounded-md leading-relaxed">
          This section needs a quick database update. Run <code className="text-gold">supabase/revamp-1.sql</code>, then{" "}
          <code className="text-gold">supabase/revamp-2.sql</code> in the Supabase SQL editor. Reload this page after that.
        </div>
      ) : (
        <DataTable data={services} columns={cols} exportName="roge-services" />
      )}
      {open && <RogeServiceForm editing={editing} onClose={() => setOpen(false)} onSaved={() => { qc.invalidateQueries({ queryKey: ["admin", "roge-services"] }); qc.invalidateQueries({ queryKey: ["roge-services"] }); setOpen(false); }} />}
    </div>
  );
}

function RogeServiceForm({ editing, onClose, onSaved }: { editing: RogeServiceRow | null; onClose: () => void; onSaved: () => void }) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [desc, setDesc] = useState(editing?.description ?? "");
  const [priceLabel, setPriceLabel] = useState(editing?.price_label ?? "");
  const [order, setOrder] = useState(editing?.sort_order?.toString() ?? "0");
  const [published, setPublished] = useState(editing?.is_published ?? true);
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      title,
      description: desc,
      price_label: priceLabel || null,
      sort_order: Number(order) || 0,
      is_published: published,
    };
    const { error } = editing
      ? await supabase.from("roge_services").update(payload).eq("id", editing.id)
      : await supabase.from("roge_services").insert(payload);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success(editing ? "Updated" : "Created");
    onSaved();
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-card border-l border-border overflow-y-auto" style={{ animation: "rise 0.3s ease both" }}>
        <form onSubmit={save} className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg">{editing ? "Edit ROGE service" : "New ROGE service"}</h3>
            <button type="button" onClick={onClose} className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-border"><X className="h-4 w-4" /></button>
          </div>
          <F label="Service name" value={title} onChange={setTitle} required />
          <div>
            <label className="eyebrow block mb-2">Description</label>
            <textarea required rows={5} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm" />
          </div>
          <F label="Format or duration line" value={priceLabel} onChange={setPriceLabel} placeholder="e.g. 60 minutes" />
          <p className="text-xs text-muted-foreground -mt-2">
            No prices. Add detail lines in the description on new lines, as Label: value.
          </p>
          <F label="Display order" type="number" value={order} onChange={setOrder} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published</label>
          <button disabled={busy} className="w-full bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase py-3.5 hover:bg-gold-deep disabled:opacity-60 inline-flex items-center justify-center gap-2">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}Save
          </button>
        </form>
      </aside>
    </>
  );
}

function F({ label, value, onChange, type = "text", required, placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="eyebrow block mb-2">{label}</label>
      <input type={type} required={required} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm" />
    </div>
  );
}
