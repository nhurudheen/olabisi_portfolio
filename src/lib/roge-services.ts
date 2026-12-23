import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type RogeService = {
  id: string;
  title: string;
  description: string;
  /** Shown only on the home page card. Never shown on the ROGE page. */
  priceLabel: string | null;
  sortOrder: number;
  isPublished: boolean;
};

/** Used until the roge_services table is added (see supabase/revamp-1.sql and revamp-2.sql). */
export const DEFAULT_ROGE_SERVICES: RogeService[] = [
  {
    id: "default-training",
    title: "Workshops and training",
    description:
      "Practical AI training for senior teams and staff, from a 60-minute leadership briefing to a half-day ROGE workshop that ends with a completed scorecard.",
    priceLabel: "From £395",
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: "default-check",
    title: "ROGE Check",
    description:
      "A review of one AI tool or agent against the four ROGE questions, with a scorecard and a fix-first list, delivered within 10 working days.",
    priceLabel: "£950",
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: "default-governance",
    title: "Governance starter pack",
    description:
      "An AI use policy, AI register and human review points, written for your organisation and ready to put to work.",
    priceLabel: "From £2,500",
    sortOrder: 3,
    isPublished: true,
  },
];

export function mapRogeService(row: any): RogeService {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    priceLabel: row.price_label || null,
    sortOrder: Number(row.sort_order ?? 0),
    isPublished: row.is_published !== false,
  };
}

export async function fetchRogeServices(): Promise<RogeService[]> {
  const { data, error } = await supabase
    .from("roge_services")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) return DEFAULT_ROGE_SERVICES;
  return (data ?? []).map(mapRogeService);
}

export function useRogeServices() {
  return useQuery({
    queryKey: ["roge-services"],
    queryFn: fetchRogeServices,
    initialData: DEFAULT_ROGE_SERVICES,
  });
}
