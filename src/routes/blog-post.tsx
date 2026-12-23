import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BookCallScheduler } from "@/components/book-call-scheduler";
import { ROGE_SUBJECT } from "@/lib/site";
import { ArrowLeft, Clock, Linkedin, Mail } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { BlogCard, BlogCover } from "@/components/blog-card";
import { CommunitySignup } from "@/components/community-signup";
import { Markdown } from "@/components/markdown";
import {
  categoryLabel,
  formatPostDate,
  isRogeCategory,
  relatedPosts,
  usePosts,
} from "@/lib/blog";
import { usePageMeta } from "@/hooks/use-page-meta";
import portrait from "@/assets/olabisi-portrait.jpg";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: posts = [], isLoading } = usePosts();
  const [bookingSubject, setBookingSubject] = useState<string | null>(null);

  const post = posts.find((p) => p.slug === slug) ?? null;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareImage = post?.shareImageUrl || post?.coverUrl || null;
  const absoluteImage =
    shareImage && typeof window !== "undefined"
      ? new URL(shareImage, window.location.origin).href
      : null;

  usePageMeta({
    title: post ? `${post.metaTitle || post.title} | Olabisi Olaigbe, ACA` : "Writing | Olabisi Olaigbe, ACA",
    description: post ? post.metaDescription || post.excerpt : undefined,
    image: post ? absoluteImage : undefined,
    url: post ? shareUrl : undefined,
  });

  if (!post) {
    return (
      <SiteLayout>
        <section className="mx-auto max-w-3xl px-5 sm:px-8 py-24 text-center">
          {isLoading ? (
            <p className="text-muted-foreground">Loading post…</p>
          ) : (
            <>
              <p className="eyebrow">Blog</p>
              <h1 className="font-display text-3xl md:text-4xl mt-4">This post could not be found.</h1>
              <p className="text-foreground/70 mt-4">It may have been moved or unpublished.</p>
              <Link
                to="/blog"
                className="mt-8 inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-7 py-4 hover:bg-gold-deep"
              >
                <ArrowLeft className="h-4 w-4" /> Back to the blog
              </Link>
            </>
          )}
        </section>
      </SiteLayout>
    );
  }

  const related = relatedPosts(posts, post, 3);
  const rogePost = isRogeCategory(post.category);

  const share = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      icon: Linkedin,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`,
      icon: XLogo,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(shareUrl)}`,
      icon: Mail,
    },
  ];

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-5 sm:px-8 pt-14 pb-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-gold hover:text-gold-deep">
          <ArrowLeft className="h-3.5 w-3.5" /> All posts
        </Link>

        <p className="eyebrow mt-8">{categoryLabel(post.category)}</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mt-4 leading-[1.12]">{post.title}</h1>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-3">
            <img src={portrait} alt="Olabisi Olaigbe" className="h-9 w-9 rounded-full object-cover object-[50%_12%]" />
            <span className="text-foreground/85">Olabisi Olaigbe</span>
          </span>
          <span>{formatPostDate(post.publishedAt)}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {post.readTime} min read
          </span>
        </div>
      </article>

      {post.coverUrl && (
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="aspect-[16/8] overflow-hidden border border-border/60">
            <BlogCover post={post} />
          </div>
        </div>
      )}

      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-10">
        {post.excerpt && (
          <p className="text-lg sm:text-xl text-foreground/85 leading-relaxed border-l-2 border-gold pl-5 mb-8">
            {post.excerpt}
          </p>
        )}
        <Markdown source={post.body} />

        {/* Share */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-wrap items-center gap-3">
          <span className="text-xs tracking-[0.16em] uppercase text-muted-foreground mr-2">Share</span>
          {share.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-border hover:border-gold hover:text-gold text-xs font-semibold transition-colors"
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </a>
          ))}
        </div>

        {/* Category call to action */}
        <div className="mt-10 bg-navy border border-electric p-7 sm:p-9 text-white">
          {rogePost ? (
            <>
              <p className="eyebrow text-teal">ROGE</p>
              <h2 className="font-display text-2xl sm:text-3xl text-white mt-3 leading-tight">
                Using AI in your business? Let's make sense of it.
              </h2>
              <p className="text-rsoft mt-3 max-w-lg leading-relaxed">
                Training, a check of one AI tool or agent, or practical governance support for your team.
              </p>
              <button
                type="button"
                onClick={() => setBookingSubject(ROGE_SUBJECT)}
                className="cursor-pointer mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal text-navy font-semibold text-xs tracking-[0.16em] uppercase px-6 py-4 hover:bg-white transition-colors"
              >
                Book a call
              </button>
            </>
          ) : (
            <>
              <p className="eyebrow">Business consulting</p>
              <h2 className="font-display text-2xl sm:text-3xl text-white mt-3 leading-tight">
                Let's talk about what's next.
              </h2>
              <p className="text-rsoft mt-3 max-w-lg leading-relaxed">
                Business Structure and Systems Review, a 1:1 Strategy Session or career support.
              </p>
              <button
                type="button"
                onClick={() => setBookingSubject("Business consulting")}
                className="cursor-pointer mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-6 py-4 hover:bg-gold-deep transition-colors"
              >
                Book a call
              </button>
            </>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border/60">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
            <h2 className="font-display text-2xl md:text-3xl">More writing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <CommunitySignup variant="box" />
      </section>

      {bookingSubject && (
        <BookCallScheduler subject={bookingSubject} onClose={() => setBookingSubject(null)} />
      )}
    </SiteLayout>
  );
}

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
