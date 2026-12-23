import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const BLOG_CATEGORIES = [
  { slug: "ai-failures-explained", label: "AI failures explained" },
  { slug: "the-roge-questions", label: "The ROGE questions" },
  { slug: "safe-ai-at-work", label: "Safe AI at work" },
  { slug: "ai-rules-in-plain-english", label: "AI rules in plain English" },
  { slug: "business-notes", label: "Business notes" },
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]["slug"];

export const BLOG_PAGE_SIZE = 9;

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  body: string;
  coverUrl: string | null;
  shareImageUrl: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  readTime: number;
  isPublished: boolean;
  publishedAt: string;
};

export function categoryLabel(category: string): string {
  return BLOG_CATEGORIES.find((c) => c.slug === category)?.label ?? category;
}

/** Business notes get the business call to action; all other categories are ROGE posts. */
export function isRogeCategory(category: string): boolean {
  return category !== "business-notes";
}

export function estimateReadTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function postPath(post: Pick<BlogPost, "slug">): string {
  return `/blog/${post.slug}`;
}

export function mapPost(row: any): BlogPost {
  const body = row.body ?? "";
  const category = (BLOG_CATEGORIES.some((c) => c.slug === row.category)
    ? row.category
    : "business-notes") as BlogCategory;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category,
    excerpt: row.excerpt ?? "",
    body,
    coverUrl: row.cover_url || null,
    shareImageUrl: row.share_image_url || null,
    metaTitle: row.meta_title || null,
    metaDescription: row.meta_description || null,
    readTime: row.read_time != null && Number(row.read_time) > 0 ? Number(row.read_time) : estimateReadTime(body),
    isPublished: row.is_published !== false,
    publishedAt: row.published_at || row.created_at || new Date().toISOString(),
  };
}

/** Used until the blog_posts table is added (see supabase/revamp-3.sql). */
export const DEFAULT_POSTS: BlogPost[] = [
  {
    id: "default-post-roge-questions",
    slug: "four-questions-before-your-team-trusts-an-ai-tool",
    title: "Four questions to ask before your team trusts an AI tool",
    category: "the-roge-questions",
    excerpt:
      "Trust in an AI tool grows quickly. Four plain questions — Reliable, Observable, Governed, Economical — show where to set the limits.",
    body: `Most AI problems at work are not technical failures. They start small: a tool is useful, someone relies on it, and nobody asks how far that trust should go.

The ROGE framework gives you four questions to ask before your team says yes. Each one is plain on purpose. If a tool cannot answer a question, that is the finding.

## 1. Reliable: does it work as intended?

Ask to see it tested on the work your team actually does. Not a demo, but real cases, including the ones where it gets things wrong.

A reliable tool has known limits. Your team should know when to check its answer and when to stop using it. If nobody can say where it fails, the tool is not ready for important work.

## 2. Observable: can we see what it does?

Ask what record is kept. What was it asked? What did it do? Who checked the answer before it was sent or used?

If the only record is a chat window that disappears when someone closes a tab, you cannot review it later. You cannot learn from it, and you cannot show a regulator or a customer what happened.

## 3. Governed: does it operate within boundaries?

Ask what it can reach. Which systems, files and customer records can it see? Who can turn it on, change it or switch it off?

A governed tool has clear rules on data and permissions, and set points where a person must review its work. Those points should match the risk of the task, not whatever is easiest to set up.

## 4. Economical: is the value worth the cost?

Ask what it costs to run, including licences, usage fees and the time people spend checking its work. Then compare that with the benefit it actually delivers.

> A cheap tool that needs a person to recheck every answer is not cheap. A costly tool that removes a slow, error-prone step can be good value.

## Put the four questions to work

Write the answers down, give each question a score from 1 to 5, and agree what to fix first. That is a ROGE Check in one paragraph: a short scorecard your team can act on, not a report that sits in a drawer.

If you want a second pair of eyes, [talk to ROGE](/contact?subject=roge) about a workshop or a ROGE Check.`,
    coverUrl: null,
    shareImageUrl: null,
    metaTitle: "Four questions to ask before your team trusts an AI tool",
    metaDescription:
      "Use the four ROGE questions — Reliable, Observable, Governed, Economical — to check an AI tool before your team relies on it.",
    readTime: 4,
    isPublished: true,
    publishedAt: "2026-12-22T09:00:00.000Z",
  },
  {
    id: "default-post-chatbot",
    slug: "what-never-to-paste-into-a-chatbot-at-work",
    title: "What never to paste into a chatbot at work",
    category: "safe-ai-at-work",
    excerpt:
      "Work chatbots are convenient, and that is the risk. A short list of what to keep out, and what to do instead.",
    body: `A work chatbot can save an hour in the day. It can also copy what you paste into places you cannot see. The safe rule is simple: paste only what you would be happy to read on the front page of a trade paper.

## Keep these out

- **Customer and client data.** Names, addresses, phone numbers, account details or anything that identifies a person.
- **Money and deals.** Prices, salaries, contracts, supplier terms and anything still being negotiated.
- **Passwords, keys and codes.** Login details, API keys and access codes should never go into a prompt.
- **Legal and personnel matters.** Disciplinary notes, grievances, health information and legal advice.
- **Work under an NDA.** Anything you agreed to keep confidential.

## Why it matters

What you paste may be stored, logged or used to improve the service. That depends on the tool and the plan your employer has bought. If you do not know which setting applies, do not paste it.

Data protection law applies to personal data in a prompt just as it does in an email or a spreadsheet. A tool that is free and personal is almost never the right place for work material.

## What to do instead

1. **Use the tool your employer has approved.** If you need another, ask before you use it.
2. **Remove names and details first.** Replace a customer name with "Customer A" and keep the details out.
3. **Share the smallest useful part.** A short description of the problem usually works as well as the full document.
4. **Check the answer before you use it.** You are still responsible for the work.
5. **Speak up early.** If something went into a tool by mistake, report it the same day.

## Make it easy to follow

Most people want to use AI safely. They just need clear rules and a checklist that fits the work. A short acceptable-use policy, plus a few examples of what to bring and what to leave out, prevents most incidents.

If your team is using AI without agreed rules, [talk to ROGE](/contact?subject=roge) about a Safe AI at work workshop or a ROGE Check.`,
    coverUrl: null,
    shareImageUrl: null,
    metaTitle: "What never to paste into a chatbot at work",
    metaDescription:
      "A plain list of what to keep out of work chatbots, why it matters, and what to do instead.",
    readTime: 4,
    isPublished: true,
    publishedAt: "2026-12-20T09:00:00.000Z",
  },
  {
    id: "default-post-eu-ai-act",
    slug: "does-the-eu-ai-act-apply-to-a-uk-business",
    title: "Does the EU AI Act apply to a UK business?",
    category: "ai-rules-in-plain-english",
    excerpt:
      "A UK company can be in scope even with no office in the EU. Here is how to tell, and what to do first.",
    body: `The short answer is: sometimes. The EU AI Act follows the market, not the address. A UK business can be in scope when it puts an AI system into use in the EU, or when the output of an AI system is used in the EU.

## Who the Act covers

The Act talks about two main roles:

- **Providers** put an AI system on the market or into service, under their own name. A UK software company that offers an AI feature to EU customers is usually a provider.
- **Deployers** use an AI system as part of their work. A UK business with EU staff or customers that uses an AI tool for them can be a deployer.

If you have no EU customers, staff or users, and no EU-based part of your business, the Act is less likely to apply to you. It can still apply to your suppliers, so the question is worth asking.

## What to check first

1. **Map where AI is used.** List each tool and agent, who uses it and for what.
2. **Map where the output is used.** If the output goes to EU customers or staff, put it on the list.
3. **Look at the risk level.** Uses such as staff recruitment, credit, education and some customer decisions carry more duties.
4. **Check your supplier paperwork.** Ask your AI suppliers what they have done for the Act and what they expect from you.
5. **Keep evidence.** A short record of what you use, who reviewed it and what you decided is worth more than a long policy nobody reads.

## What the UK does

The UK does not have a single AI Act. Instead, regulators such as the ICO and the FCA apply existing rules and principles, alongside data protection law. The UK GDPR applies to personal data in an AI prompt whether or not the EU AI Act applies.

## The practical view

Do not start with the law. Start with a list of the AI tools and agents your business uses, the risk of each one and the checks in place. That record helps you meet the EU Act, UK rules and your own customers' questions.

If you want help to map it out, [talk to ROGE](/contact?subject=roge).

*This is general information, not legal advice.*`,
    coverUrl: null,
    shareImageUrl: null,
    metaTitle: "Does the EU AI Act apply to a UK business?",
    metaDescription:
      "How a UK business can fall within the EU AI Act, what to check first, and how UK rules apply. General information, not legal advice.",
    readTime: 5,
    isPublished: true,
    publishedAt: "2026-12-18T09:00:00.000Z",
  },
];

const byNewest = (a: BlogPost, b: BlogPost) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

export async function fetchPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error) return DEFAULT_POSTS;
  return (data ?? []).map(mapPost).sort(byNewest);
}

export function usePosts() {
  return useQuery({
    queryKey: ["blog-posts"],
    queryFn: fetchPosts,
    placeholderData: DEFAULT_POSTS,
  });
}

/** Newest posts that are not business notes (for the ROGE page). */
export function rogePosts(posts: BlogPost[], limit = 3): BlogPost[] {
  return posts.filter((p) => isRogeCategory(p.category)).slice(0, limit);
}

/** Related posts: same category first, then other posts, newest first. */
export function relatedPosts(posts: BlogPost[], current: BlogPost, limit = 3): BlogPost[] {
  const others = posts.filter((p) => p.slug !== current.slug);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}

export async function subscribeToCommunity(firstName: string, email: string) {
  const { error } = await supabase.from("subscribers").insert({
    first_name: firstName.trim() || null,
    email: email.trim().toLowerCase(),
  });
  if (!error) return { ok: true as const, already: false };
  if (error.code === "23505") return { ok: true as const, already: true };
  return { ok: false as const, already: false };
}
