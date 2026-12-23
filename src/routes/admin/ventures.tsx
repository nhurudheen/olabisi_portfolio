import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { Rocket, Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/data-table";
import { SummaryCard } from "./dashboard";
import { toast } from "sonner";

type VentureRow = {
  id: string;
  name: string;
  role: string | null;
  description: string | null;
  link_url: string | null;
  link_label: string | null;
  image_url: string | null;
  is_flagship: boolean;
  sort_order: number;
  is_published: boolean;
};

export default function AdminVentures() {
  const qc = useQueryClient();
  const { data: ventures = [], isError } = useQuery({
    queryKey: ["admin", "ventures"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ventures")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as VentureRow[];
    },
    retry: false,
  });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<VentureRow | null>(null);

  const remove = async (id: string) => {
    if (!confirm("Delete this venture?")) return;
    const { error } = await supabase.from("ventures").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin", "ventures"] });
    qc.invalidateQueries({ queryKey: ["ventures"] });
  };

  const cols: Column<VentureRow>[] = [
    { key: "sn", header: "S/N", render: (row) => ventures.findIndex((item) => item.id === row.id) + 1 },
    { key: "name", header: "Name" },
    { key: "role", header: "Role", render: (r) => r.role || "—" },
    { key: "is_flagship", header: "Flagship", render: (r) => (r.is_flagship ? "Yes" : "—") },
    { key: "link_url", header: "Link", render: (r) => r.link_url || "—" },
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
        <SummaryCard icon={Rocket} label="Total Ventures" value={ventures.length} />
        <SummaryCard icon={Rocket} label="Published" value={ventures.filter((v) => v.is_published).length} />
        <SummaryCard icon={Rocket} label="Flagship" value={ventures.find((v) => v.is_flagship)?.name ?? "—"} />
      </div>
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <h2 className="font-display text-xl">Ventures</h2>
        {!isError && (
          <button onClick={() => { setEditing(null); setOpen(true); }} className="inline-flex items-center gap-2 bg-gold text-primary-foreground text-xs tracking-[0.16em] uppercase font-semibold px-4 py-2.5 hover:bg-gold-deep">
            <Plus className="h-4 w-4" /> Add venture
          </button>
        )}
      </div>
      {isError ? (
        <div className="bg-destructive/10 border border-destructive/30 text-sm p-5 rounded-md leading-relaxed">
          This section needs a quick database update. Run <code className="text-gold">supabase/revamp-1.sql</code>, then{" "}
          <code className="text-gold">supabase/revamp-2.sql</code> in the Supabase SQL editor. Reload this page after that.
        </div>
      ) : (
        <DataTable data={ventures} columns={cols} exportName="ventures" />
      )}
      {open && <VentureForm editing={editing} onClose={() => setOpen(false)} onSaved={() => { qc.invalidateQueries({ queryKey: ["admin", "ventures"] }); qc.invalidateQueries({ queryKey: ["ventures"] }); setOpen(false); }} />}
    </div>
  );
}

function VentureForm({ editing, onClose, onSaved }: { editing: VentureRow | null; onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState(editing?.name ?? "");
  const [role, setRole] = useState(editing?.role ?? "");
  const [desc, setDesc] = useState(editing?.description ?? "");
  const [linkUrl, setLinkUrl] = useState(editing?.link_url ?? "");
  const [linkLabel, setLinkLabel] = useState(editing?.link_label ?? "");
  const [imageUrl, setImageUrl] = useState(editing?.image_url ?? "");
  const [order, setOrder] = useState(editing?.sort_order?.toString() ?? "0");
  const [flagship, setFlagship] = useState(editing?.is_flagship ?? false);
  const [published, setPublished] = useState(editing?.is_published ?? true);
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      name,
      role: role || null,
      description: desc || null,
      link_url: linkUrl || null,
      link_label: linkLabel || null,
      image_url: imageUrl || null,
      sort_order: Number(order) || 0,
      is_flagship: flagship,
      is_published: published,
    };
    const { error } = editing
      ? await supabase.from("ventures").update(payload).eq("id", editing.id)
      : await supabase.from("ventures").insert(payload);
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
            <h3 className="font-display text-lg">{editing ? "Edit venture" : "New venture"}</h3>
            <button type="button" onClick={onClose} className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-border"><X className="h-4 w-4" /></button>
          </div>
          <F label="Name" value={name} onChange={setName} required />
          <F label="Role (for example Founder)" value={role} onChange={setRole} />
          <div>
            <label className="eyebrow block mb-2">Description</label>
            <textarea rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm" />
          </div>
          <F label="Link URL (for example /roge or https://...)" value={linkUrl} onChange={setLinkUrl} placeholder="/roge or https://gidira.com/" />
          <F label="Link label (for example Visit ROGE)" value={linkLabel} onChange={setLinkLabel} />
          <F label="Logo / image URL (optional)" value={imageUrl} onChange={setImageUrl} placeholder="/logo.png or https://..." />
          <F label="Display order" type="number" value={order} onChange={setOrder} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={flagship} onChange={(e) => setFlagship(e.target.checked)} /> Flagship (shown first and wide)</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published on the home page</label>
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
