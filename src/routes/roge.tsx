import { Link } from "react-router-dom";
import { Reveal } from "@/components/reveal";
import { useRogeServices } from "@/lib/roge-services";
import { categoryLabel, formatPostDate, postPath, rogePosts, usePosts } from "@/lib/blog";
import { ROGE_DISCLAIMER, SOCIAL } from "@/lib/site";
import portrait from "@/assets/olabisi-portrait.jpg";
import rogeLogoWhite from "@/assets/roge-logo-white.png";
import rogeLogoNavy from "@/assets/roge-logo-navy.png";
import { ArrowRight } from "lucide-react";

const QUESTIONS = [
  {
    letter: "R",
    title: "Reliable",
    question: "Does it work as intended?",
    text: "Tested on real cases, with known limits and a plan for when it gets things wrong.",
    tile: "bg-navy text-white",
  },
  {
    letter: "O",
    title: "Observable",
    question: "Can we see what it does?",
    text: "A record of what it was asked, what it did and who approved the result.",
    tile: "bg-electric text-white",
  },
  {
    letter: "G",
    title: "Governed",
    question: "Does it operate within boundaries?",
    text: "Clear rules on data and permissions, and set points where a person must review.",
    tile: "bg-teal text-navy",
  },
  {
    letter: "E",
    title: "Economical",
    question: "Is the value worth the cost?",
    text: "Licences, usage fees and rework, set against the benefit it actually delivers.",
    tile: "bg-navy text-teal",
  },
];

const STATS = [
  {
    value: "32%",
    text: "of UK businesses used at least one AI technology in 2026, up from 16% in 2025.",
    label: "UK Government AI adoption survey 2026",
    href: "https://www.gov.uk/government/publications/ai-adoption-survey-2026/ai-adoption-survey-report-2026-executive-summary",
  },
  {
    value: "31%",
    text: "of UK workers who use generative AI for work do so without their employer knowing.",
    label: "Deloitte GenAI Workforce Survey 2026",
    href: "https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html",
  },
  {
    value: "41%",
    text: "of organisations have a formal AI governance framework, although 92% use AI in at least one business process.",
    label: "Gartner, December 2026",
    href: "https://www.gartner.com/en/newsroom/press-releases/2026-12-14-gartner-survey-finds-only-41-percent-of-organizations-have-a-formal-ai-governance-framework",
  },
];

const SCORECARD = [
  { label: "Reliable", line: "Does it work as intended?", score: 4 },
  { label: "Observable", line: "Can we see what it does?", score: 2 },
  { label: "Governed", line: "Does it operate within boundaries?", score: 3 },
  { label: "Economical", line: "Is the value worth the cost?", score: 4 },
];

const ROGE_CONTACT = "/contact?subject=roge";

export default function RogePage() {
  const { data: services = [] } = useRogeServices();
  const { data: allPosts = [] } = usePosts();
  const posts = rogePosts(allPosts, 3);

  return (
    <div className="min-h-screen bg-white text-navy font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/roge" aria-label="ROGE home">
              <img src={rogeLogoNavy} alt="ROGE" className="h-9 w-auto" />
            </Link>
            <Link to="/" className="text-[13px] text-rmuted hover:text-navy">
              by Olabisi Olaigbe
            </Link>
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold" aria-label="ROGE">
            <a href="#framework" className="text-navy hover:text-electric py-1">Framework</a>
            <a href="#services" className="text-navy hover:text-electric py-1">Services</a>
            <a href="#check" className="text-navy hover:text-electric py-1">ROGE Check</a>
            <a href="#founder" className="text-navy hover:text-electric py-1">Founder</a>
            <Link
              to={ROGE_CONTACT}
              className="inline-flex items-center justify-center bg-electric text-white text-sm font-semibold px-5 py-2.5 hover:bg-navy transition-colors"
            >
              Talk to ROGE
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <Reveal direction="up" className="flex-1 min-w-0">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
              AI Governance · Assurance · Training
            </p>
            <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mt-5 text-white">
              Keep your AI from going <span className="text-teal">rogue</span>.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-rsoft max-w-xl leading-relaxed">
              ROGE helps organisations adopt AI tools and agents safely. We train your people, check
              your AI against four plain questions, and put practical controls and evidence in place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to={ROGE_CONTACT}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal text-navy font-semibold text-sm px-6 py-3.5 hover:bg-white transition-colors"
              >
                Talk to ROGE
              </Link>
              <a
                href="#check"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/45 hover:border-white text-white font-semibold text-sm px-6 py-3.5 transition-colors"
              >
                How a ROGE Check works
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delay={120} className="w-full lg:w-[420px] shrink-0">
            <div className="bg-white text-navy p-6 shadow-[0_30px_60px_rgba(4,9,22,0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="font-sans text-lg text-navy">ROGE Check</strong>
                <span className="px-2.5 py-0.5 bg-[#DDF4F1] text-navy text-xs font-semibold">Example scorecard</span>
              </div>
              <p className="text-sm text-rmuted mt-2">Reviewed: an AI assistant that drafts customer replies</p>
              <div className="mt-4">
                {SCORECARD.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3 py-3 border-t border-rline">
                    <div>
                      <strong className="text-navy">{row.label}</strong>
                      <p className="text-[13px] text-rmuted">{row.line}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="flex gap-1" aria-hidden>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <i key={n} className={`block w-3.5 h-2 ${n <= row.score ? "bg-electric" : "bg-rline"}`} />
                        ))}
                      </span>
                      <b className="text-navy">{row.score}/5</b>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-rline">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-electric">Fix first</p>
                <p className="text-sm text-navy mt-1">
                  Turn on activity logs. Add a human review step before replies are sent.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Framework */}
      <section id="framework" className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <Reveal>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">The ROGE framework</p>
            <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">Intelligent AI is not enough.</h2>
            <p className="text-base sm:text-lg text-rmuted mt-3 max-w-2xl">
              Before an AI tool or agent goes near important work, four questions need an answer.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {QUESTIONS.map((q, i) => (
              <Reveal key={q.letter} delay={i * 80}>
                <div className="bg-white border border-rline p-6 h-full flex flex-col gap-2.5">
                  <div className={`w-14 h-14 flex items-center justify-center font-sans font-bold text-2xl ${q.tile}`}>
                    {q.letter}
                  </div>
                  <h3 className="font-sans font-bold text-xl text-navy mt-2">{q.title}</h3>
                  <strong className="text-navy text-sm">{q.question}</strong>
                  <p className="text-[15px] text-rmuted leading-relaxed">{q.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="bg-electric text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <Reveal>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-white max-w-3xl leading-tight">
              AI use is running ahead of the controls around it.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {STATS.map((s, i) => (
              <Reveal key={s.value} delay={i * 90}>
                <div className="border-t-2 border-white/60 pt-5 h-full flex flex-col gap-2">
                  <p className="font-sans font-bold text-5xl leading-none text-white">{s.value}</p>
                  <p className="text-white/95 text-[15px] leading-relaxed">{s.text}</p>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white underline underline-offset-2 mt-auto"
                  >
                    {s.label}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services (no prices on this page) */}
      <section id="services" className="bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <Reveal>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">Services</p>
            <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">Make AI work better for your business</h2>
            <p className="text-rmuted mt-3 max-w-2xl">
              Each engagement is tailored to your team. Tell us what you need and we will reply within two business days.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 80} className="h-full">
                <div className="bg-white border border-rline p-6 h-full flex flex-col gap-3">
                  <h3 className="font-sans font-bold text-xl text-navy leading-snug">{s.title}</h3>
                  <p className="text-[15px] text-rmuted leading-relaxed flex-1">{s.description}</p>
                  <Link
                    to={ROGE_CONTACT}
                    className="inline-flex items-center gap-2 text-[15px] font-semibold text-electric hover:text-navy pt-2"
                  >
                    Ask about this <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How a ROGE Check works */}
      <section id="check" className="bg-white border-y border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <Reveal>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">ROGE Check</p>
            <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">How a ROGE Check works</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {[
              {
                n: "1",
                title: "Choose one AI tool or agent",
                text: "A chatbot, a copilot, an automation or an agent that your team uses or plans to use.",
                tile: "bg-navy text-white",
              },
              {
                n: "2",
                title: "We review it against the four questions",
                text: "We look at how it is used, what it can access, what records it keeps and what it costs.",
                tile: "bg-electric text-white",
              },
              {
                n: "3",
                title: "You get a scorecard and what to fix first",
                text: "A score from 1 to 5 for each question, and a short, plain list of what to fix first.",
                tile: "bg-teal text-navy",
              },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 80}>
                <div className="flex flex-col gap-3">
                  <div className={`w-11 h-11 flex items-center justify-center font-sans font-bold text-xl ${step.tile}`}>
                    {step.n}
                  </div>
                  <h3 className="font-sans font-bold text-xl text-navy leading-snug">{step.title}</h3>
                  <p className="text-rmuted leading-relaxed">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* From the blog */}
      {posts.length > 0 && (
        <section id="blog" className="bg-white border-t border-rline">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">From the blog</p>
                <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">
                  Practical notes on AI governance
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-electric hover:text-navy self-start sm:self-auto"
              >
                Read the blog <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={i * 80} className="h-full">
                  <article className="bg-white border border-rline p-6 h-full flex flex-col gap-2.5">
                    <p className="text-xs font-bold tracking-[0.16em] uppercase text-electric">
                      {categoryLabel(post.category)}
                    </p>
                    <h3 className="font-sans font-bold text-xl text-navy leading-snug">
                      <Link to={postPath(post)} className="hover:text-electric transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-[15px] text-rmuted leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[13px] text-rmuted">
                      <span>{formatPostDate(post.publishedAt)}</span>
                      <span>{post.readTime} min read</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Founder */}
      <section id="founder" className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <Reveal direction="right" className="shrink-0">
            <img
              src={portrait}
              alt="Olabisi Olaigbe"
              className="w-[240px] sm:w-[280px] aspect-[4/5] object-cover object-[50%_12%]"
            />
          </Reveal>
          <Reveal direction="left" delay={100} className="flex-1 min-w-0">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">Founder</p>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl mt-3 text-navy">
              Built by a controls assurance professional
            </h2>
            <p className="text-base sm:text-lg text-rmuted mt-4 max-w-2xl leading-relaxed">
              ROGE was founded by Olabisi Olaigbe, a chartered accountant (ACA, ICAN) with a background
              in finance, risk, controls and assurance in regulated financial services. She created the
              ROGE framework to bring the discipline of controls testing to AI tools and agents.
            </p>
            <p className="text-[15px] text-rmuted mt-4 max-w-2xl leading-relaxed">
              She is currently developing further specialist knowledge in AI governance and AI management
              systems, including preparation for the AIGP and ISO/IEC 42001 Lead Implementer qualifications.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-[15px] font-semibold text-electric hover:text-navy mt-5">
              More about Olabisi <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
              Talk to ROGE about a workshop or a ROGE Check.
            </h2>
            <p className="text-rsoft mt-3">
              Tell us where you are with AI and what you want to achieve. We reply within two business days.
            </p>
          </div>
          <Link
            to={ROGE_CONTACT}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 bg-teal text-navy font-semibold text-sm px-6 py-3.5 hover:bg-white transition-colors"
          >
            Send an enquiry <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rfoot text-[#B4C0DA] text-[13px] mt-auto">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <img src={rogeLogoWhite} alt="ROGE" className="h-8 w-auto self-start" />
            <p className="leading-relaxed">{ROGE_DISCLAIMER}</p>
          </div>
          <nav className="flex flex-col gap-2 md:items-end shrink-0" aria-label="ROGE links">
            <Link to="/" className="text-white hover:underline">workwitholabisi.com</Link>
            {SOCIAL.rogeInstagram && (
              <a href={SOCIAL.rogeInstagram} target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                @roge.ai on Instagram
              </a>
            )}
            {SOCIAL.rogeLinkedin && (
              <a href={SOCIAL.rogeLinkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                ROGE on LinkedIn
              </a>
            )}
          </nav>
        </div>
      </footer>
    </div>
  );
}
