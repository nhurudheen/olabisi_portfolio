import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { categoryLabel, formatPostDate, postPath, type BlogPost } from "@/lib/blog";

export function BlogCover({ post, className = "" }: { post: BlogPost; className?: string }) {
  const label = categoryLabel(post.category);
  if (post.coverUrl) {
    return (
      <img
        src={post.coverUrl}
        alt=""
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-navy via-[#16264d] to-[#0b1530] flex flex-col justify-between p-5 ${className}`}
      aria-hidden
    >
      <span className="h-1 w-10 bg-gold" />
      <div>
        <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-teal">{label}</p>
        <p className="font-display text-2xl leading-tight text-white mt-2">Olabisi Olaigbe</p>
      </div>
    </div>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="h-full flex flex-col bg-card border border-border/60 hover:border-gold/60 transition-colors">
      <Link to={postPath(post)} className="block aspect-[16/10] overflow-hidden border-b border-border/60" aria-label={post.title}>
        <BlogCover post={post} />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold-deep">
          {categoryLabel(post.category)}
        </p>
        <h3 className="font-display text-xl leading-snug mt-3">
          <Link to={postPath(post)} className="hover:text-gold transition-colors">
            {post.title}
          </Link>
        </h3>
        <p className="text-sm text-foreground/70 leading-relaxed mt-3 line-clamp-2">{post.excerpt}</p>
        <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>{formatPostDate(post.publishedAt)}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {post.readTime} min read
          </span>
        </div>
      </div>
    </article>
  );
}
