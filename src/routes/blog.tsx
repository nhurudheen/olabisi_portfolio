import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { BlogCard } from "@/components/blog-card";
import { CommunitySignup } from "@/components/community-signup";
import { BLOG_CATEGORIES, BLOG_PAGE_SIZE, categoryLabel, usePosts, type BlogCategory } from "@/lib/blog";
import { usePageMeta } from "@/hooks/use-page-meta";

type Filter = "all" | BlogCategory;

export default function BlogPage() {
  const { data: posts = [], isLoading } = usePosts();
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(0);

  usePageMeta({
    title: "Writing | Olabisi Olaigbe, ACA",
    description:
      "Practical notes on AI governance, safe AI at work and running a well-controlled business.",
  });

  const filtered = useMemo(
    () => (filter === "all" ? posts : posts.filter((p) => p.category === filter)),
    [posts, filter],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / BLOG_PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const current = filtered.slice(safePage * BLOG_PAGE_SIZE, safePage * BLOG_PAGE_SIZE + BLOG_PAGE_SIZE);

  const pick = (next: Filter) => {
    setFilter(next);
    setPage(0);
  };

  return (
    <SiteLayout>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
          <Reveal>
            <p className="eyebrow">Blog</p>
            <h1 className="font-display text-4xl md:text-5xl mt-4 leading-tight">Writing</h1>
            <p className="text-foreground/70 mt-5 max-w-2xl leading-relaxed">
              Practical notes on AI governance, safe AI at work and running a well-controlled business.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10">
        <CommunitySignup variant="box" />
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
        <div className="flex flex-wrap gap-2 text-xs items-center">
          <button
            onClick={() => pick("all")}
            className={`px-3 py-2 border tracking-[0.14em] uppercase font-semibold transition-colors ${
              filter === "all" ? "bg-gold text-primary-foreground border-gold" : "border-border hover:border-gold"
            }`}
          >
            All
          </button>
          {BLOG_CATEGORIES.map((c) => (
            <button
              key={c.slug}
              onClick={() => pick(c.slug)}
              className={`px-3 py-2 border tracking-[0.14em] uppercase font-semibold transition-colors ${
                filter === c.slug ? "bg-gold text-primary-foreground border-gold" : "border-border hover:border-gold"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground py-20">Loading posts…</p>
        ) : current.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">
            {filter === "all" ? "No posts yet. Please check back soon." : `No posts in ${categoryLabel(filter)} yet.`}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {current.map((post, i) => (
              <Reveal key={post.id} delay={i * 60}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12 text-xs">
            <button
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
              className="px-4 py-2.5 border border-border hover:border-gold disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                aria-current={safePage === n ? "page" : undefined}
                className={`h-10 w-10 inline-flex items-center justify-center border font-semibold ${
                  safePage === n ? "bg-gold text-primary-foreground border-gold" : "border-border hover:border-gold"
                }`}
              >
                {n + 1}
              </button>
            ))}
            <button
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage(safePage + 1)}
              className="px-4 py-2.5 border border-border hover:border-gold disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
