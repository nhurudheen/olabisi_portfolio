import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { BookCallScheduler } from "@/components/book-call-scheduler";
import { useRogeServices, type RogeService } from "@/lib/roge-services";
import { categoryLabel, formatPostDate, postPath, rogePosts, usePosts } from "@/lib/blog";
import { ROGE_DISCLAIMER, ROGE_SUBJECT, SOCIAL } from "@/lib/site";
import portrait from "@/assets/olabisi-portrait.jpg";
import rogeLogoWhite from "@/assets/roge-logo-white.png";
import rogeLogoNavy from "@/assets/roge-logo-navy.png";
import { ArrowRight, ExternalLink } from "lucide-react";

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

const FACTS = [
  {
    label: "Covers",
    value: "Chatbots and copilots, AI features inside software you already use, automations and AI agents",
  },
  {
    label: "Best for",
    value: "Small and mid-sized organisations whose teams already use AI, or who have been asked how they control it",
  },
  {
    label: "Draws on",
    value: "UK data protection law, the EU AI Act, the NIST AI Risk Management Framework and ISO/IEC 42001",
  },
  {
    label: "How you start",
    value: "A free 20-minute call, then one first step with a fixed scope and price",
  },
  {
    label: "You end with",
    value: "A team that knows the rules, a clear view of each tool and a short list of what to fix",
  },
];

const SIGNS = [
  "Nobody could list the AI tools your team used this week",
  "Client or customer information gets pasted into chatbots",
  "AI-written work goes out without a second pair of eyes",
  "A client, insurer or supplier form has asked how you use AI",
  "You pay for AI tools and cannot say what they save",
  "There is no written rule on what AI may and may not be used for",
];

const SIGN_MSGS = [
  "Two or more means it is worth a conversation.",
  "One so far. Two or more means it is worth a conversation.",
  "That is worth a conversation. A 20-minute call will show you where to start.",
  "AI is running well ahead of your rules. A 20-minute call will find the first thing to fix.",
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

const STEPS = [
  {
    title: "Book a call",
    text: "Twenty minutes, free. Tell us which AI tools your team uses and what prompted the question.",
  },
  {
    title: "Agree a first step",
    text: "You get the scope and the price in writing. Nothing starts until you say yes.",
  },
  {
    title: "We do the work",
    text: "A session with your team or a review of one tool, built around how you actually work.",
  },
  {
    title: "Decide what comes next",
    text: "You keep everything we produce. Carry on by yourselves or go further with us.",
  },
];

const CHECK_STEPS = [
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
    title: "You get a scorecard",
    text: "A score from 1 to 5 for each question, and a short list of what to fix first.",
    tile: "bg-teal text-navy",
  },
];

const RECEIVE = [
  "The scope and the price in writing, before any work starts",
  "A one-page summary of practical next steps after a discovery session",
  "Training built around the AI tools and tasks your team really has",
  "A ROGE scorecard for each tool reviewed, scored from 1 to 5 on all four questions",
  "A short list of what to fix first, in order",
];

const COMPARE = [
  {
    title: "ROGE or a free AI course?",
    text: "Free courses teach the basics to everyone. ROGE works on your business: your tools, your data and the rules your team will follow.",
  },
  {
    title: "Training or a review?",
    text: "Training helps your people use AI well. A ROGE Check looks hard at one tool and tells you what to fix. If you are unsure, start with the training.",
  },
  {
    title: "Advice or an audit?",
    text: "ROGE gives practical advice and education. If you need a formal audit, a certificate or a legal opinion, we will say so and point you to the right kind of specialist.",
  },
];

const FAQ = [
  {
    q: "How much does it cost?",
    a: "Every engagement has a fixed price, agreed in writing before work starts. It depends on the size of your team, the number of AI tools involved and whether you want training, a review or both. After a 20-minute call you will have a written quote within two business days.",
  },
  {
    q: "What happens on the call?",
    a: "It takes 20 minutes and it is free. You describe the AI tools your team uses and what prompted the question. You leave with a suggested first step, even if that step is not with ROGE.",
  },
  {
    q: "We are a small team. Is ROGE for us?",
    a: "Yes. ROGE is built for small and mid-sized organisations. If a handful of people use AI on client or customer work, a few clear rules will help.",
  },
  {
    q: "Is a ROGE Check an audit or a certification?",
    a: "No. It is an advisory review. It is not a formal audit, an assurance opinion, a certification or legal advice, and it does not guarantee compliance.",
  },
  {
    q: "Which frameworks does ROGE draw on?",
    a: "The four ROGE questions draw on recognised sources, including UK data protection law, the EU AI Act, the NIST AI Risk Management Framework and ISO/IEC 42001. ROGE helps you prepare. It does not certify you against any of them.",
  },
  {
    q: "Do you work online or in person?",
    a: "Sessions run online, so your team can join from anywhere. In-person sessions can be arranged.",
  },
];

function parseService(service: RogeService) {
  const lines = service.description
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const summary = lines[0] ?? "";
  const details = lines.slice(1).map((line) => {
    const i = line.indexOf(":");
    return i > 0
      ? { label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() }
      : { label: "", value: line };
  });
  return { summary, details };
}

const inputClass =
  "w-full min-h-12 px-3 py-2.5 border border-[#6B7A99] bg-white text-navy text-base outline-none focus:border-electric";

export default function RogePage() {
  const { data: services = [] } = useRogeServices();
  const { data: allPosts = [] } = usePosts();
  const posts = rogePosts(allPosts, 3);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [signs, setSigns] = useState<boolean[]>(() => SIGNS.map(() => false));
  const signCount = signs.filter(Boolean).length;
  const signMsg = SIGN_MSGS[signCount < 2 ? signCount : signCount < 4 ? 2 : 3];

  return (
    <div className="min-h-screen bg-mist text-navy font-sans flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link to="/roge" aria-label="ROGE home">
              <img src={rogeLogoNavy} alt="ROGE" className="h-11 w-auto" />
            </Link>
            <Link to="/" className="text-[13px] text-rmuted hover:text-navy">
              by Olabisi Olaigbe
            </Link>
          </div>
          <nav className="hidden md:flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold" aria-label="ROGE">
            <a href="#framework" className="text-navy hover:text-electric py-2">Framework</a>
            <a href="#services" className="text-navy hover:text-electric py-2">Services</a>
            <a href="#how" className="text-navy hover:text-electric py-2">How it works</a>
            <a href="#faq" className="text-navy hover:text-electric py-2">Questions</a>
          </nav>
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="cursor-pointer inline-flex items-center justify-center bg-electric text-white text-sm font-semibold px-5 py-2.5 hover:bg-navy transition-colors"
          >
            Book a call
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 min-w-0 flex flex-col items-start gap-6">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
              AI Education · Governance · Advisory
            </p>
            <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight text-white">
              Keep your AI from going <span className="text-teal">rogue</span>.
            </h1>
            <p className="text-base sm:text-lg text-rsoft max-w-xl leading-relaxed">
              Whether you are exploring AI for the first time or already using it, ROGE offers
              practical training, workshops and advisory support to help you see the opportunities,
              recognise the risks and adopt AI responsibly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center bg-teal text-navy font-semibold text-[15px] px-6 py-3.5 hover:bg-white transition-colors"
              >
                Book a call
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center border border-white/45 hover:border-white text-white font-semibold text-[15px] px-6 py-3.5 transition-colors"
              >
                Explore training and workshops
              </a>
            </div>
            <p className="text-sm text-rsoft max-w-lg leading-relaxed">
              The call is free and takes 20 minutes. ROGE is advisory and educational: legal advice,
              formal audits and certification stay with the specialists who provide them.
            </p>
          </div>

          <div className="w-full lg:w-[420px] shrink-0">
            <div className="bg-white text-navy p-6 shadow-[0_30px_60px_rgba(4,9,22,0.5)] flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="font-sans text-lg text-navy">ROGE Check</strong>
                <span className="px-2.5 py-0.5 bg-[#DDF4F1] text-navy text-xs font-semibold">Example scorecard</span>
              </div>
              <p className="text-sm text-rmuted">Reviewed: an AI assistant that drafts customer replies</p>
              <div>
                {SCORECARD.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3 py-3 border-t border-rline">
                    <div>
                      <strong className="text-navy">{row.label}</strong>
                      <p className="text-[13px] text-rmuted">{row.line}</p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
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
              <div className="pt-3 border-t border-rline">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-electric">Fix first</p>
                <p className="text-sm text-navy mt-1">
                  Turn on activity logs. Add a human review step before replies are sent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What ROGE does */}
      <section id="glance">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 grid gap-6 lg:grid-cols-2 items-stretch">
          <div className="bg-navy text-white p-7 sm:p-10 flex flex-col justify-center gap-4">
            <h2 className="font-sans font-bold text-3xl text-white">What ROGE does</h2>
            <p className="text-lg text-rsoft">
              ROGE helps a business use AI with its eyes open. We train your people, review the AI
              tools you rely on and show you what to fix first.
            </p>
            <p className="text-rsoft">
              Everything is built on four plain questions: is it reliable, observable, governed and
              economical?
            </p>
          </div>
          <dl className="bg-white border border-rline m-0">
            {FACTS.map((f) => (
              <div
                key={f.label}
                className="grid gap-x-5 gap-y-1.5 px-6 py-4 border-t border-rline first:border-t-0 sm:grid-cols-[130px_1fr]"
              >
                <dt className="font-bold text-electric">{f.label}</dt>
                <dd className="m-0">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Signs self-check */}
      <section id="signs" className="bg-white border-y border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-wrap items-start gap-9 lg:gap-16">
          <div className="flex-1 basis-[520px] min-w-0 flex flex-col gap-6">
            <div>
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-navy">Is it time to put rules around AI?</h2>
              <p className="text-lg text-rmuted mt-3">Tick what sounds familiar.</p>
            </div>
            <fieldset className="border-0 p-0 m-0 flex flex-col">
              <legend className="sr-only">Signs that your business needs rules for AI</legend>
              {SIGNS.map((s, i) => (
                <label
                  key={s}
                  className="flex flex-row items-start gap-4 py-4 border-t border-rline text-[17px] font-medium normal-case tracking-normal cursor-pointer last:border-b"
                >
                  <input
                    type="checkbox"
                    checked={signs[i]}
                    onChange={(e) => {
                      const next = [...signs];
                      next[i] = e.target.checked;
                      setSigns(next);
                    }}
                    className="shrink-0 w-6 h-6 mt-0.5 accent-electric"
                  />
                  <span>{s}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <div className="flex-1 basis-[300px] max-w-md lg:sticky lg:top-24 bg-navy text-white p-7 sm:p-8 flex flex-col items-start gap-4">
            <div className="font-sans font-bold text-6xl leading-none text-teal">
              {signCount} <span className="text-xl font-semibold text-rsoft">of 6</span>
            </div>
            <p aria-live="polite" className="text-rsoft">{signMsg}</p>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center bg-teal text-navy font-semibold text-[15px] px-6 py-3.5 hover:bg-white transition-colors"
            >
              Book a call
            </button>
          </div>
        </div>
      </section>

      {/* Framework */}
      <section id="framework">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">The ROGE framework</p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">Intelligent AI is not enough.</h2>
          <p className="text-lg text-rmuted mt-3 max-w-2xl">
            Before an AI tool or agent goes near important work, four questions need an answer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
            {QUESTIONS.map((q) => (
              <div key={q.letter} className="bg-white border border-rline p-7 flex flex-col items-start gap-2.5">
                <div className={`w-14 h-14 flex items-center justify-center font-sans font-bold text-2xl ${q.tile}`}>
                  {q.letter}
                </div>
                <h3 className="font-sans font-bold text-xl text-navy mt-1">{q.title}</h3>
                <strong className="text-navy text-sm">{q.question}</strong>
                <p className="text-[15px] text-rmuted leading-relaxed">{q.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="bg-electric text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-white max-w-3xl leading-tight">
            AI use is running ahead of the controls around it.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-9">
            {STATS.map((s) => (
              <div key={s.value} className="border-t-2 border-white/60 pt-5 flex flex-col gap-2">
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
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">Services</p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">
            Make AI work better for your business
          </h2>
          <p className="text-rmuted mt-3 max-w-2xl">
            Each engagement is tailored to your team, with a fixed scope and a fixed price agreed in
            writing before work starts. Book a call to find the right first step.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
            {services.map((s, i) => {
              const parsed = parseService(s);
              const isCheck = /roge check/i.test(s.title);
              return (
                <div key={s.id} className="bg-white border border-rline p-6 flex flex-col items-start gap-3">
                  {i === 0 && (
                    <p className="text-xs font-bold tracking-[0.18em] uppercase text-electric">A good first step</p>
                  )}
                  <h3 className="font-sans font-bold text-xl text-navy leading-snug">{s.title}</h3>
                  <p className="text-[15px] text-rmuted leading-relaxed">{parsed.summary}</p>
                  {parsed.details.length > 0 && (
                    <ul className="list-none p-0 m-0 self-stretch text-sm">
                      {parsed.details.map((d) => (
                        <li key={d.value} className="py-2.5 border-t border-rline text-rmuted">
                          {d.label && <b className="block font-semibold text-navy">{d.label}</b>}
                          {d.value}
                        </li>
                      ))}
                    </ul>
                  )}
                  {isCheck ? (
                    <a href="#check" className="mt-auto pt-2.5 font-semibold text-electric hover:text-navy">
                      See how it works
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setBookingOpen(true)}
                      aria-label={`Book a call about ${s.title}`}
                      className="cursor-pointer mt-auto pt-2.5 font-semibold text-electric hover:text-navy text-left"
                    >
                      Book a call
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-sm text-rmuted mt-6 max-w-3xl">
            Coming later: tailored AI governance frameworks and implementation support. The review is
            an educational and advisory service, not a formal audit, certification or assurance opinion.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 bg-white border-y border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-navy">How working with ROGE goes</h2>
          <p className="text-lg text-rmuted mt-3">
            Start small, with one session or one tool. Go further only if it earns its keep.
          </p>
          <ol className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-9">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t-[3px] border-navy pt-4 flex flex-col gap-2">
                <span className="font-sans font-bold text-4xl leading-none text-electric" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="font-sans font-bold text-xl text-navy">{step.title}</h3>
                <p className="text-rmuted leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-9">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="cursor-pointer inline-flex items-center justify-center bg-electric text-white font-semibold text-[15px] px-6 py-3.5 hover:bg-navy transition-colors"
            >
              Book a call
            </button>
          </div>
        </div>
      </section>

      {/* ROGE Check */}
      <section id="check" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">ROGE Check</p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl mt-3 text-navy">
            How an AI Governance Review works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-9">
            {CHECK_STEPS.map((step) => (
              <div key={step.n} className="flex flex-col gap-2.5">
                <div className={`w-11 h-11 flex items-center justify-center font-sans font-bold text-xl ${step.tile}`}>
                  {step.n}
                </div>
                <h3 className="font-sans font-bold text-xl text-navy leading-snug">{step.title}</h3>
                <p className="text-rmuted leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From the blog */}
      {posts.length > 0 && (
        <section id="blog" className="bg-white border-t border-rline">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9">
              {posts.map((post) => (
                <article key={post.id} className="bg-white border border-rline p-6 flex flex-col gap-2.5">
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
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What you receive */}
      <section id="receive" className="bg-white border-y border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-wrap items-start gap-9 lg:gap-16">
          <div className="flex-1 basis-[520px] min-w-0 flex flex-col gap-6">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-navy">What you receive</h2>
            <ul className="list-none p-0 m-0 flex flex-col">
              {RECEIVE.map((item) => (
                <li
                  key={item}
                  className="relative py-4 pl-9 border-t border-rline text-[17px] last:border-b"
                >
                  <span
                    aria-hidden
                    className="absolute left-1 top-6 w-3.5 h-2 border-l-[3px] border-b-[3px] border-teal -rotate-45"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 basis-[300px] max-w-md bg-mist border-l-4 border-navy p-7 flex flex-col gap-2.5">
            <h3 className="font-sans font-bold text-xl text-navy">Not included</h3>
            <p className="text-rmuted">
              Legal advice, a formal audit or assurance opinion, certification, and the technical build
              or security testing of AI systems.
            </p>
            <p className="text-rmuted">ROGE advises. The decisions stay yours.</p>
          </div>
        </div>
      </section>

      {/* Where ROGE fits */}
      <section id="compare">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-navy">Where ROGE fits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 mt-9">
            {COMPARE.map((c) => (
              <div key={c.title} className="border-t-[3px] border-electric pt-4 pb-7 flex flex-col gap-2.5">
                <h3 className="font-sans font-bold text-xl text-navy">{c.title}</h3>
                <p className="text-rmuted leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="bg-white border-y border-rline">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <img
            src={portrait}
            alt="Olabisi Olaigbe"
            className="w-[240px] sm:w-[280px] aspect-[4/5] object-cover object-[50%_12%]"
          />
          <div className="flex-1 min-w-0 flex flex-col items-start gap-4">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-electric">Founder</p>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-[34px] text-navy">
              Built by a controls assurance professional
            </h2>
            <p className="text-[17px] text-rmuted max-w-2xl leading-relaxed">
              ROGE was founded by Olabisi Olaigbe, a chartered accountant (ACA, ICAN) with a background
              in finance, risk, controls and assurance in regulated financial services. She created the
              ROGE framework to bring the discipline of controls testing to AI tools and agents.
            </p>
            <p className="text-[15px] text-rmuted max-w-2xl leading-relaxed">
              She is currently developing further specialist knowledge in AI governance and AI management
              systems, including preparation for the AIGP and ISO/IEC 42001 Lead Implementer qualifications.
            </p>
            <Link to="/about" className="font-semibold text-electric hover:text-navy py-2.5">
              More about Olabisi
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-wrap items-start gap-7 lg:gap-16">
          <h2 className="flex-1 basis-[260px] font-sans font-bold text-3xl md:text-4xl text-navy">Questions</h2>
          <div className="flex-1 basis-[560px] min-w-0">
            {FAQ.map((item, i) => (
              <details key={item.q} open={i === 0} className="group border-t border-rline last:border-b">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex justify-between items-center gap-5 py-5 font-sans font-bold text-lg sm:text-[19px] text-navy after:content-['+'] after:shrink-0 after:text-[28px] after:font-normal after:leading-none after:text-electric group-open:after:content-['−']">
                  {item.q}
                </summary>
                <p className="text-rmuted pb-5 pr-0 sm:pr-10 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Book / enquiry */}
      <section id="book" className="scroll-mt-24 bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          <div className="flex-1 min-w-0 flex flex-col items-start gap-4">
            <h2 className="font-sans font-bold text-3xl md:text-[38px] text-white leading-tight">
              Using AI in your business? Let's make sense of it.
            </h2>
            <p className="text-rsoft text-lg max-w-xl leading-relaxed">
              Book a free 20-minute call. Tell us which AI tools your team uses and what prompted the
              question, and we will suggest a first step.
            </p>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="cursor-pointer inline-flex items-center justify-center bg-teal text-navy font-semibold text-[15px] px-6 py-3.5 hover:bg-white transition-colors"
            >
              Book a call
            </button>
          </div>
          <RogeEnquiryForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rfoot text-[#B4C0DA] text-[13px] mt-auto">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <img src={rogeLogoWhite} alt="ROGE" className="h-9 w-auto self-start" />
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
                ROGE on LinkedIn <ExternalLink className="inline h-3 w-3" />
              </a>
            )}
          </nav>
        </div>
      </footer>

      {bookingOpen && <BookCallScheduler onClose={() => setBookingOpen(false)} />}
    </div>
  );
}

function RogeEnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    teamSize: "1 to 10",
    promptedBy: "A client or insurer asked about AI",
    tools: "",
  });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const message = [
      form.organisation && `Organisation: ${form.organisation}`,
      `Team size: ${form.teamSize}`,
      `What prompted this: ${form.promptedBy}`,
      form.tools && `AI tools used: ${form.tools}`,
    ]
      .filter(Boolean)
      .join("\n");
    const { error: insertError } = await supabase.from("messages").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: ROGE_SUBJECT,
      message,
    });
    setBusy(false);
    if (insertError) {
      setError("Something went wrong. Please try again, or email directly.");
      return;
    }
    setSent(true);
  };

  return (
    <form
      onSubmit={submit}
      className="flex-1 basis-[400px] min-w-0 max-w-xl w-full bg-white text-navy p-7 sm:p-8 flex flex-col gap-3.5"
    >
      <h3 className="font-sans font-bold text-xl text-navy">Prefer to write? Send details instead.</h3>
      {sent ? (
        <p className="text-electric font-medium">
          Thank you. Your details are sent and we will reply within two business days.
        </p>
      ) : (
        <>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            Name
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            Work email
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            Organisation
            <input
              autoComplete="organization"
              value={form.organisation}
              onChange={(e) => setForm({ ...form, organisation: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            Team size
            <select
              value={form.teamSize}
              onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
              className={inputClass}
            >
              <option>1 to 10</option>
              <option>11 to 50</option>
              <option>51 to 250</option>
              <option>Over 250</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            What prompted this?
            <select
              value={form.promptedBy}
              onChange={(e) => setForm({ ...form, promptedBy: e.target.value })}
              className={inputClass}
            >
              <option>A client or insurer asked about AI</option>
              <option>Staff use AI and we have no rules</option>
              <option>We are rolling out an AI tool</option>
              <option>We want training for the team</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold normal-case tracking-normal">
            Which AI tools does your team use?
            <input
              placeholder="For example ChatGPT or Copilot"
              value={form.tools}
              onChange={(e) => setForm({ ...form, tools: e.target.value })}
              className={inputClass}
            />
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="self-start inline-flex items-center justify-center bg-electric text-white font-semibold text-[15px] px-6 py-3.5 hover:bg-navy transition-colors disabled:opacity-60"
          >
            {busy ? "Sending…" : "Send details"}
          </button>
          <p className="text-sm text-rmuted">
            We reply within two business days.{" "}
            <Link to="/privacy" className="text-electric underline underline-offset-2">
              Privacy notice
            </Link>
          </p>
        </>
      )}
    </form>
  );
}
