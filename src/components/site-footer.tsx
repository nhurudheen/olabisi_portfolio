import { Link } from "react-router-dom";
import { CONTACT_EMAIL, SOCIAL } from "@/lib/site";
import { CommunitySignup } from "./community-signup";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-11 flex flex-wrap justify-between gap-8 text-sm">
        <div className="max-w-xs flex flex-col gap-1.5">
          <p className="font-display text-lg">
            Olabisi <span className="text-gold">Olaigbe</span>, ACA
          </p>
          <p className="text-muted-foreground">AI governance and assurance professional</p>
          <p className="text-muted-foreground">© {new Date().getFullYear()} Olabisi Olaigbe</p>
          <CommunitySignup variant="footer" />
        </div>
        <nav className="flex flex-wrap content-start gap-x-6 gap-y-1 text-foreground/85 max-w-md" aria-label="Footer">
          <Link to="/roge" className="py-2 hover:text-gold">ROGE</Link>
          <Link to="/blog" className="py-2 hover:text-gold">Blog</Link>
          <Link to="/shop" className="py-2 hover:text-gold">Book</Link>
          <Link to="/about" className="py-2 hover:text-gold">About</Link>
          <Link to="/contact" className="py-2 hover:text-gold">Contact</Link>
          <a href={SOCIAL.gidira} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">Gidira</a>
          {SOCIAL.bigCareerNetwork && (
            <a href={SOCIAL.bigCareerNetwork} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">Big Career Network</a>
          )}
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">LinkedIn</a>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">Instagram</a>
          <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gold">Facebook</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="py-2 hover:text-gold">{CONTACT_EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}
