import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { Newspaper, Plus, Pencil, Trash2, X, Loader2, ExternalLink } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/data-table";
import { SummaryCard } from "./dashboard";
import { toast } from "sonner";
import {
  BLOG_CATEGORIES,
  categoryLabel,
  estimateReadTime,
  formatPostDate,
  slugify,
  type BlogCategory,
} from "@/lib/blog";

type PostRow = {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  body: string;
  cover_url: string | null;
  share_image_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  read_time: number | null;
  is_published: boolean;
  published_at: string;
};

export default function AdminBlog() {
  const qc = useQueryClient();
  const { data: posts = [], isError } = useQuery({
    queryKey: ["admin", "blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("published_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as PostRow[];
    },
    retry: false,
  });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PostRow | null>(null);

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin", "blog-posts"] });
    qc.invalidateQueries({ queryKey: ["blog-posts"] });
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    refresh();
  };

  const togglePublish = async (row: PostRow) => {
    const { error } = await supabase
      .from("blog_posts")
      .update({ is_published: !row.is_published })
      .eq("id", row.id);
    if (error) return toast.error(error.message);
    toast.success(row.is_published ? "Post moved to drafts" : "Post published");
    refresh();
  };

  const cols: Column<PostRow>[] = [
    { key: "sn", header: "S/N", render: (row) => posts.findIndex((item) => item.id === row.id) + 1 },
    {
      key: "title",
      header: "Title",
      render: (r) => (
        <div className="min-w-[220px]">
          <p className="font-medium">{r.title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">/blog/{r.slug}</p>
        </div>
      ),
      csv: (r) => r.title,
    },
    { key: "category", header: "Category", render: (r) => categoryLabel(r.category), csv: (r) => categoryLabel(r.category) },
    { key: "published_at", header: "Date", render: (r) => formatPostDate(r.published_at), csv: (r) => r.published_at },
    {
      key: "is_published",
      header: "Status",
      render: (r) =>
        r.is_published ? (
          <span className="text-gold text-xs font-semibold">Published</span>
        ) : (
          <span className="text-muted-foreground text-xs">Draft</span>
        ),
      csv: (r) => (r.is_published ? "Published" : "Draft"),
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex gap-2">
          {r.is_published && (
            <a
              href={`/blog/${r.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              title="View post"
              className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-gold hover:text-gold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            onClick={() => togglePublish(r)}
            className="h-8 px-2 inline-flex items-center justify-center border border-border rounded text-[11px] hover:border-gold hover:text-gold"
          >
            {r.is_published ? "Unpublish" : "Publish"}
          </button>
          <button
            onClick={() => { setEditing(r); setOpen(true); }}
            title="Edit post"
            className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-gold hover:text-gold"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => remove(r.id)}
            title="Delete post"
            className="h-8 w-8 inline-flex items-center justify-center border border-border rounded hover:border-destructive hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <SummaryCard icon={Newspaper} label="Total Posts" value={posts.length} />
        <SummaryCard icon={Newspaper} label="Published" value={posts.filter((p) => p.is_published).length} />
        <SummaryCard icon={Newspaper} label="Drafts" value={posts.filter((p) => !p.is_published).length} />
      </div>
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <h2 className="font-display text-xl">Blog posts</h2>
        {!isError && (
          <button
            onClick={() => { setEditing(null); setOpen(true); }}
            className="inline-flex items-center gap-2 bg-gold text-primary-foreground text-xs tracking-[0.16em] uppercase font-semibold px-4 py-2.5 hover:bg-gold-deep"
          >
            <Plus className="h-4 w-4" /> New post
          </button>
        )}
      </div>
      {isError ? (
        <div className="bg-destructive/10 border border-destructive/30 text-sm p-5 rounded-md leading-relaxed">
          This section needs a quick database update. Run <code className="text-gold">supabase/revamp-3.sql</code> in
          the Supabase SQL editor. Reload this page after that.
        </div>
      ) : (
        <DataTable data={posts} columns={cols} exportName="blog-posts" />
      )}
      {open && (
        <PostForm
          editing={editing}
          onClose={() => setOpen(false)}
          onSaved={() => { refresh(); setOpen(false); }}
        />
      )}
    </div>
  );
}

function PostForm({ editing, onClose, onSaved }: { editing: PostRow | null; onClose: () => void; onSaved: () => void }) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [slug, setSlug] = useState(editing?.slug ?? "");
  const [category, setCategory] = useState<BlogCategory>((editing?.category as BlogCategory) ?? "the-roge-questions");
  const [excerpt, setExcerpt] = useState(editing?.excerpt ?? "");
  const [body, setBody] = useState(editing?.body ?? "");
  const [cover, setCover] = useState(editing?.cover_url ?? "");
  const [shareImage, setShareImage] = useState(editing?.share_image_url ?? "");
  const [metaTitle, setMetaTitle] = useState(editing?.meta_title ?? "");
  const [metaDesc, setMetaDesc] = useState(editing?.meta_description ?? "");
  const [readTime, setReadTime] = useState(editing?.read_time?.toString() ?? "");
  const [published, setPublished] = useState(editing?.is_published ?? false);
  const [date, setDate] = useState(() => {
    const d = editing?.published_at ? new Date(editing.published_at) : new Date();
    return Number.isNaN(d.getTime()) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
  });
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSlug = slug.trim() ? slugify(slug) : slugify(title);
    if (!finalSlug) return toast.error("Please add a title or a slug");
    setBusy(true);
    const payload = {
      title: title.trim(),
      slug: finalSlug,
      category,
      excerpt: excerpt.trim(),
      body,
      cover_url: cover.trim() || null,
      share_image_url: shareImage.trim() || null,
      meta_title: metaTitle.trim() || null,
      meta_description: metaDesc.trim() || null,
      read_time: readTime.trim() ? Number(readTime) : estimateReadTime(body),
      is_published: published,
      published_at: new Date(`${date}T09:00:00`).toISOString(),
    };
    const { error } = editing
      ? await supabase.from("blog_posts").update(payload).eq("id", editing.id)
      : await supabase.from("blog_posts").insert(payload);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success(editing ? "Post updated" : "Post created");
    onSaved();
  };

  const previewMinutes = readTime.trim() ? Number(readTime) : estimateReadTime(body);

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} />
      <aside
        className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl bg-card border-l border-border overflow-y-auto"
        style={{ animation: "rise 0.3s ease both" }}
      >
        <form onSubmit={save} className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg">{editing ? "Edit post" : "New post"}</h3>
            <button type="button" onClick={onClose} className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-border">
              <X className="h-4 w-4" />
            </button>
          </div>

          <F label="Title" value={title} onChange={setTitle} required />
          <F label="Web address (leave blank to make it from the title)" value={slug} onChange={setSlug} placeholder="my-post-title" />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="eyebrow block mb-2">Category</label>
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value as BlogCategory)}
                className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm"
              >
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.label}</option>
                ))}
              </select>
            </div>
            <F label="Date" type="date" value={date} onChange={setDate} required />
          </div>

          <div>
            <label className="eyebrow block mb-2">Summary (shown on cards, two lines)</label>
            <textarea
              required
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="eyebrow block mb-2">Body</label>
            <textarea
              required
              rows={16}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm font-mono leading-relaxed"
            />
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
              Simple formatting: <code>## Heading</code>, <code>&gt; Quote</code>,{" "}
              <code>![Image description](image url)</code>, <code>[link text](url)</code>,{" "}
              <code>**bold**</code>, <code>*italic*</code>, and lines that start with <code>-</code> or{" "}
              <code>1.</code> for lists. Leave a blank line between paragraphs. About {previewMinutes} min read.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <F label="Cover image URL (optional)" value={cover} onChange={setCover} placeholder="/blog/cover.jpg or https://..." />
            <F label="Share image URL (optional, defaults to cover)" value={shareImage} onChange={setShareImage} placeholder="https://..." />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <F label="Search title (optional)" value={metaTitle} onChange={setMetaTitle} placeholder="Defaults to the post title" />
            <F label="Read time in minutes (optional)" type="number" value={readTime} onChange={setReadTime} placeholder="Auto from the body" />
          </div>
          <div>
            <label className="eyebrow block mb-2">Search and link description (optional)</label>
            <textarea
              rows={2}
              value={metaDesc}
              onChange={(e) => setMetaDesc(e.target.value)}
              placeholder="Defaults to the summary"
              className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published on the blog
          </label>

          <button
            disabled={busy}
            className="w-full bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase py-3.5 hover:bg-gold-deep disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}Save post
          </button>
        </form>
      </aside>
    </>
  );
}

function F({
  label, value, onChange, type = "text", required, placeholder,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="eyebrow block mb-2">{label}</label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-border focus:border-gold outline-none px-4 py-3 text-sm"
      />
    </div>
  );
}
