import { Link } from "react-router-dom";
import { useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { ServiceRow } from "@/components/service-row";
import { BookCallModal } from "@/components/book-call-modal";
import { BlogCard } from "@/components/blog-card";
import { CommunitySignup } from "@/components/community-signup";
import { useServices } from "@/lib/services";
import { useVentures, type Venture } from "@/lib/ventures";
import { useRogeServices } from "@/lib/roge-services";
import { usePosts } from "@/lib/blog";
import portrait from "@/assets/olabisi-portrait.jpg";
import heroTexture from "@/assets/hero-texture.jpg";
import rogeLogo from "@/assets/roge-logo-white.png";
import { ArrowRight, ExternalLink } from "lucide-react";

const ROGE_QUESTIONS = [
  { letter: "R", title: "Reliable", line: "Does it work as intended?" },
  { letter: "O", title: "Observable", line: "Can we see what it does?" },
  { letter: "G", title: "Governed", line: "Does it operate within boundaries?" },
  { letter: "E", title: "Economical", line: "Is the value worth the cost?" },
];

export default function HomePage() {
  const { data: services = [] } = useServices();
  const { data: rogeServices = [] } = useRogeServices();
  const { data: ventures = [] } = useVentures();
  const { data: posts = [] } = usePosts();
  const [callOpen, setCallOpen] = useState(false);
  const latestPosts = posts.slice(0, 3);

  const businessServices = services.filter((s) => s.category === "business");
  const careerServices = services.filter((s) => s.category === "career");

  return (
    <SiteLayout>
      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <img src={heroTexture} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-20 pb-24 md:pt-28 md:pb-32 grid md:grid-cols-12 gap-12 items-center">
          <Reveal direction="up" className="md:col-span-7">
            <p className="eyebrow">AI Governance &amp; Assurance Professional</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] mt-5 tracking-tight">
              I build things people can <span className="text-gradient-gold">trust</span>.
            </h1>
            <p className="mt-6 text-base md:text-lg text-foreground/75 max-w-xl leading-relaxed">
              I'm Olabisi Olaigbe, a chartered accountant. I help organisations govern and assure
              their AI through ROGE, and I help business owners build the structure and systems to grow.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                to="/roge"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-7 py-4 hover:bg-gold-deep transition-colors"
              >
                Explore ROGE <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/#work"
                className="w-full sm:w-auto inline-flex items-center justify-center border border-foreground/30 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.16em] uppercase px-7 py-4 transition-colors"
              >
                Work with me
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl border-t border-border/60 pt-6">
              {[
                { k: "ACA", v: "Chartered accountant (ICAN)" },
                { k: "700+", v: "Businesses joined Gidira in its first month" },
                { k: "ROGE", v: "Creator of the framework for trustworthy AI" },
              ].map((s) => (
                <div key={s.v}>
                  <p className="font-display text-2xl text-gold">{s.k}</p>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal direction="left" delay={150} className="md:col-span-5">
            <div className="relative aspect-[4/5] max-w-md mx-auto mb-8 md:mb-0">
              <div className="absolute -inset-2 border border-gold/40" />
              <div className="absolute inset-0 overflow-hidden">
                <img src={portrait} alt="Olabisi Olaigbe" className="w-full h-full object-cover object-[50%_12%]" />
              </div>
              <Link
                to="/roge"
                className="absolute -bottom-6 left-0 sm:-left-6 bg-navy border border-electric px-5 py-4 max-w-[250px] block"
              >
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-teal">Now building</p>
                <p className="font-display text-sm text-white mt-1 leading-snug">ROGE: AI governance and assurance</p>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Work with me */}
      <section id="work" className="bg-sand text-[#14110E]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
          <Reveal>
            <p className="eyebrow text-brown">Work with me</p>
            <h2 className="font-display text-3xl md:text-4xl mt-3 text-[#14110E]">How I can help</h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
            {/* AI governance and assurance */}
            <Reveal delay={80}>
              <div className="bg-navy text-white p-7 sm:p-10 h-full flex flex-col gap-5 border border-electric">
                <p className="eyebrow text-teal">For organisations</p>
                <h3 className="font-display text-2xl md:text-3xl text-white">AI governance and assurance</h3>
                <p className="text-sm text-rsoft">
                  Delivered through ROGE, for organisations that want to adopt AI tools and agents safely.
                </p>
                <div className="flex flex-col">
                  {rogeServices.slice(0, 3).map((s) => (
                    <div key={s.id} className="flex items-start justify-between gap-4 py-3 border-t border-white/15">
                      <div className="min-w-0">
                        <p className="font-display text-base text-white leading-snug">{s.title}</p>
                        <p className="text-xs text-rsoft mt-1 leading-relaxed">{s.description}</p>
                      </div>
                      {s.priceLabel && (
                        <p className="font-display text-base sm:text-lg text-white whitespace-nowrap">{s.priceLabel}</p>
                      )}
                    </div>
                  ))}
                </div>
                <Link
                  to="/roge"
                  className="mt-auto w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-teal text-navy font-semibold text-xs tracking-[0.16em] uppercase px-6 py-4 hover:bg-white transition-colors"
                >
                  See ROGE services <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            {/* Business consulting */}
            <Reveal delay={150}>
              <div className="bg-white border border-sandline p-7 sm:p-10 h-full flex flex-col gap-4 text-[#14110E]">
                <p className="eyebrow text-brown">For business owners</p>
                <h3 className="font-display text-2xl md:text-3xl text-[#14110E]">Business consulting</h3>
                <div className="flex flex-col">
                  {businessServices.length === 0 ? (
                    <p className="text-sm text-sandmuted py-4 border-t border-sandline">Services are being updated. Please check back soon.</p>
                  ) : (
                    businessServices.map((s) => <ServiceRow key={s.id} service={s} />)
                  )}
                </div>
                {careerServices.length > 0 && (
                  <>
                    <p className="pt-5 border-t border-sandline text-[11px] font-bold tracking-[0.2em] uppercase text-brown">
                      Career support
                    </p>
                    <div className="flex flex-col">
                      {careerServices.map((s) => <ServiceRow key={s.id} service={s} compact />)}
                    </div>
                  </>
                )}
                <button
                  onClick={() => setCallOpen(true)}
                  className="mt-auto w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#14110E] text-white text-xs font-semibold tracking-[0.16em] uppercase px-7 py-4 hover:bg-brown transition-colors"
                >
                  Book a call
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ROGE feature */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
        <Reveal>
          <div className="border border-electric bg-navy text-white flex flex-col lg:flex-row">
            <div className="flex-1 p-7 sm:p-10 flex flex-col items-start gap-5">
              <div className="flex flex-wrap items-center gap-4">
                <img src={rogeLogo} alt="ROGE" className="h-10 w-auto" />
                <span className="border border-white/50 px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-white">
                  Flagship
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-white">Keep your AI from going rogue.</h2>
              <p className="text-sm sm:text-base text-rsoft max-w-lg leading-relaxed">
                ROGE is my AI governance and assurance practice. It helps organisations adopt AI tools
                and agents safely, through training, reviews and practical governance.
              </p>
              <Link
                to="/roge"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal text-navy font-semibold text-xs tracking-[0.16em] uppercase px-6 py-4 hover:bg-white transition-colors"
              >
                Visit ROGE <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:w-80 bg-rpanel p-7 sm:p-10 flex flex-col justify-center">
              {ROGE_QUESTIONS.map((q) => (
                <div key={q.letter} className="flex items-center gap-4 py-3.5 border-b border-white/15 last:border-b-0">
                  <b className="font-display text-2xl text-teal w-6">{q.letter}</b>
                  <div>
                    <p className="font-semibold text-white leading-snug">{q.title}</p>
                    <p className="text-sm text-rsoft">{q.line}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Latest from the blog */}
      {latestPosts.length > 0 && (
        <section className="border-t border-border/60">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Blog</p>
                <h2 className="font-display text-3xl md:text-4xl mt-3">Latest writing</h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-gold hover:text-gold-deep border-b border-gold/40 pb-1 self-start sm:self-auto"
              >
                Read the blog <ArrowRight className="h-3 w-3" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-10">
              {latestPosts.map((post, i) => (
                <Reveal key={post.id} delay={i * 80}>
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Join my community */}
      <section aria-labelledby="community-heading">
        <CommunitySignup variant="band" />
      </section>

      {/* 4. Ventures */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
          <Reveal>
            <p className="eyebrow">Ventures</p>
            <h2 className="font-display text-3xl md:text-4xl mt-3">What I'm building</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {ventures.map((v, i) => (
              <Reveal key={v.id} delay={i * 80} className={v.isFlagship ? "md:col-span-2 lg:col-span-3" : ""}>
                <VentureCard venture={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About (short) */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">About</p>
            <h2 className="font-display text-3xl md:text-4xl mt-3">Numbers-trained. People-obsessed.</h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">
              I trained as a chartered accountant (ACA, ICAN) and work in controls assurance in regulated
              financial services, checking that important processes work and can be evidenced. I bring
              the same habit to AI and to the businesses I advise.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-gold hover:text-gold-deep border-b border-gold/40 pb-1"
            >
              More about me <ArrowRight className="h-3 w-3" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Closing */}
      <section className="bg-card border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl leading-tight">
              Let's talk about what's <span className="text-gradient-gold">next</span>.
            </h2>
            <p className="text-foreground/70 mt-4">
              ROGE enquiries, business consulting, speaking or partnerships. Share a few details
              and I'll reply within two business days.
            </p>
          </div>
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-7 py-4 hover:bg-gold-deep transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>

      {callOpen && <BookCallModal onClose={() => setCallOpen(false)} />}
    </SiteLayout>
  );
}

function VentureCard({ venture }: { venture: Venture }) {
  const isRoge = venture.isFlagship || venture.name.trim().toUpperCase() === "ROGE";
  const external = !!venture.linkUrl && /^https?:\/\//i.test(venture.linkUrl);

  return (
    <article
      className={`h-full flex flex-col gap-3 p-7 border transition-colors ${
        isRoge ? "bg-navy border-electric text-white" : "bg-card border-border/60 hover:border-gold/60"
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        {venture.imageUrl ? (
          <img src={venture.imageUrl} alt={venture.name} className="h-10 w-auto object-contain" />
        ) : isRoge ? (
          <img src={rogeLogo} alt="ROGE" className="h-9 w-auto" />
        ) : null}
        {venture.role && (
          <p className={`text-[11px] tracking-[0.18em] uppercase font-semibold ${isRoge ? "text-teal" : "text-gold"}`}>
            {venture.role}
          </p>
        )}
        {venture.isFlagship && (
          <span className="border border-white/50 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white">
            Flagship
          </span>
        )}
      </div>
      <h3 className={`font-display text-2xl leading-tight ${isRoge ? "text-white" : ""}`}>{venture.name}</h3>
      {venture.description && (
        <p className={`text-sm leading-relaxed flex-1 ${isRoge ? "text-rsoft" : "text-foreground/70"}`}>
          {venture.description}
        </p>
      )}
      {venture.linkUrl && (
        <div className="mt-2">
          {external ? (
            <a
              href={venture.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase border-b pb-1 ${
                isRoge ? "text-white border-white/40 hover:border-white" : "text-gold border-gold/40 hover:text-gold-deep"
              }`}
            >
              {venture.linkLabel || "Visit"} <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <Link
              to={venture.linkUrl}
              className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase border-b pb-1 ${
                isRoge ? "text-white border-white/40 hover:border-white" : "text-gold border-gold/40 hover:text-gold-deep"
              }`}
            >
              {venture.linkLabel || "Learn more"} <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
