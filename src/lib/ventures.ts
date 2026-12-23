import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type Venture = {
  id: string;
  name: string;
  role: string | null;
  description: string | null;
  linkUrl: string | null;
  linkLabel: string | null;
  imageUrl: string | null;
  isFlagship: boolean;
  sortOrder: number;
  isPublished: boolean;
};

/** Used until the ventures table is added (see supabase/revamp-1.sql and revamp-2.sql). */
export const DEFAULT_VENTURES: Venture[] = [
  {
    id: "default-roge",
    name: "ROGE",
    role: "Founder",
    description:
      "My AI governance and assurance practice. ROGE helps organisations adopt AI tools and agents safely, through training, reviews and practical governance.",
    linkUrl: "/roge",
    linkLabel: "Visit ROGE",
    imageUrl: null,
    isFlagship: true,
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: "default-gidira",
    name: "Gidira",
    role: "Founder",
    description: "A home for trustworthy, reliable vendors in Nigeria. 700+ businesses joined in its first month.",
    linkUrl: "https://gidira.com/",
    linkLabel: "Visit gidira.com",
    imageUrl: null,
    isFlagship: false,
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: "default-bcn",
    name: "Big Career Network",
    role: "Co-founder",
    description: "A career community for professionals who want to grow with intention.",
    linkUrl: null,
    linkLabel: null,
    imageUrl: null,
    isFlagship: false,
    sortOrder: 3,
    isPublished: true,
  },
  {
    id: "default-lamp",
    name: "Lamp & Light 2027",
    role: "Author",
    description: "365 King James verses, one for every day of the year. A Kindle ebook.",
    linkUrl: "/shop",
    linkLabel: "See the book",
    imageUrl: null,
    isFlagship: false,
    sortOrder: 4,
    isPublished: true,
  },
];

export function mapVenture(row: any): Venture {
  return {
    id: row.id,
    name: row.name,
    role: row.role ?? null,
    description: row.description ?? null,
    linkUrl: row.link_url ?? null,
    linkLabel: row.link_label ?? null,
    imageUrl: row.image_url ?? null,
    isFlagship: !!row.is_flagship,
    sortOrder: Number(row.sort_order ?? 0),
    isPublished: row.is_published !== false,
  };
}

export async function fetchVentures(): Promise<Venture[]> {
  const { data, error } = await supabase
    .from("ventures")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) return DEFAULT_VENTURES;
  return (data ?? []).map(mapVenture);
}

export function useVentures() {
  return useQuery({
    queryKey: ["ventures"],
    queryFn: fetchVentures,
    initialData: DEFAULT_VENTURES,
  });
}
