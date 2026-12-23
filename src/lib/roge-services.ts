import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type RogeService = {
  id: string;
  title: string;
  description: string;
  /** Format or duration line, e.g. "60 minutes". No prices. */
  priceLabel: string | null;
  sortOrder: number;
  isPublished: boolean;
};

/** Used until the roge_services table is added (see supabase/revamp-1.sql and revamp-2.sql). */
export const DEFAULT_ROGE_SERVICES: RogeService[] = [
  {
    id: "default-discovery",
    title: "AI Discovery Session",
    description:
      "A 60-minute conversation about how your business uses AI or plans to, followed by a one-page summary of practical next steps.\nLength: 60 minutes, online\nYou get: a one-page summary of next steps",
    priceLabel: "60 minutes",
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: "default-awareness",
    title: "AI Awareness Training",
    description:
      "Practical AI education for business owners, teams and professionals: AI basics, generative versus agentic AI, common risks and responsible use.\nLeadership briefing: 60 minutes\nTeam session: 90 minutes, up to 20 people",
    priceLabel: "60 or 90 minutes",
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: "default-workshop",
    title: "Responsible AI Workshop",
    description:
      "An interactive session for organisations introducing AI: identifying use cases, understanding risks, human oversight and basic governance practices.\nShort workshop: 90 minutes, up to 20 people\nHalf day: up to 15 people",
    priceLabel: "90 minutes or half day",
    sortOrder: 3,
    isPublished: true,
  },
  {
    id: "default-check",
    title: "AI Governance Review (ROGE Check)",
    description:
      "A structured advisory review of one AI tool or agent against the four ROGE questions, with a scorecard and what to fix first.\nScope: one AI tool or agent\nDelivered in: 10 working days",
    priceLabel: "10 working days",
    sortOrder: 4,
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
