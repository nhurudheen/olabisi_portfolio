import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { CONTACT_EMAIL } from "@/lib/site";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function PrivacyPage() {
  usePageMeta({
    title: "Privacy notice | Olabisi Olaigbe, ACA",
    description: "How your name and email are used when you join the community.",
  });

  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-20">
        <Reveal>
          <p className="eyebrow">Privacy</p>
          <h1 className="font-display text-4xl md:text-5xl mt-4 leading-tight">Privacy notice</h1>
          <p className="text-foreground/70 mt-5 leading-relaxed">
            This notice explains what happens to your details when you join my community.
          </p>

          <div className="mt-10 space-y-6 text-foreground/80 leading-relaxed">
            <div>
              <h2 className="font-display text-xl text-foreground">What I collect</h2>
              <p className="mt-2">
                Your first name and email address, when you fill in the “Join my community” form.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl text-foreground">How I use it</h2>
              <p className="mt-2">
                To send you occasional updates and new blog posts on AI governance and running a
                well-controlled business. I do not sell your details or share them for marketing.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl text-foreground">How to leave the list</h2>
              <p className="mt-2">
                Use the unsubscribe link in any email, or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:text-gold-deep underline underline-offset-2">
                  {CONTACT_EMAIL}
                </a>{" "}
                and I will remove your details.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl text-foreground">Where it is stored</h2>
              <p className="mt-2">
                Your details are stored in a secure database and an email tool used only to send
                these updates. They are kept for as long as you remain on the list.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
