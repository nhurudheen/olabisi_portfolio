import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Users, Trash2 } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/data-table";
import { SummaryCard } from "./dashboard";
import { toast } from "sonner";

type SubscriberRow = {
  id: string;
  first_name: string | null;
  email: string;
  created_at: string;
};

export default function AdminSubscribers() {
  const qc = useQueryClient();
  const { data: subscribers = [], isError } = useQuery({
    queryKey: ["admin", "subscribers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subscribers")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as SubscriberRow[];
    },
    retry: false,
  });

  const remove = async (id: string, email: string) => {
    if (!confirm(`Remove ${email} from the community list?`)) return;
    const { error } = await supabase.from("subscribers").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removed");
    qc.invalidateQueries({ queryKey: ["admin", "subscribers"] });
  };

  const dayStart = new Date();
  dayStart.setHours(0, 0, 0, 0);
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const thisWeek = subscribers.filter((s) => new Date(s.created_at) >= weekStart).length;

  const cols: Column<SubscriberRow>[] = [
    { key: "sn", header: "S/N", render: (row) => subscribers.findIndex((item) => item.id === row.id) + 1 },
    { key: "first_name", header: "First name", render: (r) => r.first_name || "—" },
    { key: "email", header: "Email" },
    {
      key: "created_at",
      header: "Joined",
      render: (r) => new Date(r.created_at).toLocaleString(),
      csv: (r) => r.created_at,
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <button
          onClick={() => remove(r.id, r.email)}
          title="Remove from list"
          className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-destructive hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <SummaryCard icon={Users} label="Total subscribers" value={subscribers.length} />
        <SummaryCard icon={Users} label="Joined this week" value={thisWeek} />
        <SummaryCard icon={Users} label="New today" value={subscribers.filter((s) => new Date(s.created_at) >= dayStart).length} />
      </div>
      <h2 className="font-display text-xl">Community sign-ups</h2>
      {isError ? (
        <div className="bg-destructive/10 border border-destructive/30 text-sm p-5 rounded-md leading-relaxed">
          This section needs a quick database update. Run <code className="text-gold">supabase/revamp-3.sql</code> in
          the Supabase SQL editor. Reload this page after that.
        </div>
      ) : (
        <DataTable data={subscribers} columns={cols} exportName="subscribers" />
      )}
    </div>
  );
}
