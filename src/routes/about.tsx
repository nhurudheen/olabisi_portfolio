import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { useVentures } from "@/lib/ventures";
import portrait from "@/assets/olabisi-portrait.jpg";

export default function AboutPage() {
  const { data: ventures = [] } = useVentures();

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 grid md:grid-cols-12 gap-12 items-start">
        <Reveal direction="right" className="md:col-span-5">
          <div className="relative aspect-[4/5] max-w-sm">
            <div className="absolute -inset-2 border border-gold/40" />
            <img
              src={portrait}
              alt="Olabisi Olaigbe"
              className="relative w-full h-full object-cover object-[50%_12%]"
            />
          </div>
        </Reveal>
        <Reveal direction="left" delay={100} className="md:col-span-7">
          <p className="eyebrow">AI Governance &amp; Assurance Professional</p>
          <h1 className="font-display text-4xl md:text-5xl mt-4 leading-tight">
            Numbers-trained. People-obsessed.
          </h1>
          <div className="mt-8 space-y-5 text-foreground/80 leading-relaxed">
            <p>
              I'm Olabisi Olaigbe, a chartered accountant based in Edinburgh, bringing business,
              technology and governance together. I trained as a chartered accountant (ACA, ICAN) and
              work in controls assurance in regulated financial services, where my job is to check that
              important processes work and can be evidenced. I apply the same discipline to AI through
              ROGE, and to the businesses I advise on structure and systems.
            </p>
            <p className="text-foreground/65 text-sm">
              I'm currently developing further specialist knowledge in AI governance and AI management
              systems, including preparation for the AIGP and ISO/IEC 42001 Lead Implementer qualifications.
            </p>
          </div>

          <Link
            to="/#work"
            className="mt-9 w-full sm:w-auto inline-flex items-center justify-center bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-7 py-4 hover:bg-gold-deep transition-colors"
          >
            Work with me
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-border/60 bg-card/30">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-5">Credentials</p>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="font-semibold text-foreground">ACA</p>
                <p className="text-foreground/65 mt-0.5">Institute of Chartered Accountants of Nigeria</p>
              </li>
              <li>
                <p className="font-semibold text-foreground">Controls assurance</p>
                <p className="text-foreground/65 mt-0.5">
                  Financial reporting controls and SOX testing in regulated financial services
                </p>
              </li>
              <li>
                <p className="font-semibold text-foreground">ROGE framework</p>
                <p className="text-foreground/65 mt-0.5">Creator of the framework for trustworthy AI</p>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-5">What I'm building</p>
            <ul className="space-y-4 text-sm">
              {ventures.length > 0 ? (
                ventures.map((v) => (
                  <li key={v.id}>
                    <p className="font-semibold text-foreground">{v.name}</p>
                    <p className="text-foreground/65 mt-0.5">
                      {v.role}
                      {v.name === "ROGE" ? " · AI education, governance and advisory" : ""}
                      {v.name === "Gidira" ? " · 700+ businesses joined in its first month" : ""}
                    </p>
                  </li>
                ))
              ) : (
                <li className="text-foreground/65">Details are being updated.</li>
              )}
            </ul>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
