import { Link } from "react-router-dom";
import { CONTACT_EMAIL, SOCIAL } from "@/lib/site";
import { CommunitySignup } from "./community-signup";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg">Olabisi Olaigbe, ACA</p>
          <p className="text-sm text-muted-foreground mt-3 max-w-xs">AI governance and assurance professional</p>
          <CommunitySignup variant="footer" />
          <p className="text-xs text-muted-foreground mt-4">© {new Date().getFullYear()} Olabisi Olaigbe</p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Explore</p>
          <ul className="space-y-2 text-foreground/75">
            <li><Link to="/roge" className="hover:text-gold">ROGE</Link></li>
            <li><Link to="/#work" className="hover:text-gold">Work with me</Link></li>
            <li><Link to="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link to="/shop" className="hover:text-gold">Ebooks</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Elsewhere</p>
          <ul className="space-y-2 text-foreground/75">
            <li><a href={SOCIAL.gidira} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Gidira</a></li>
            {SOCIAL.bigCareerNetwork && (
              <li><a href={SOCIAL.bigCareerNetwork} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Big Career Network</a></li>
            )}
            <li><a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold">LinkedIn</a></li>
            <li><a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a></li>
            <li><a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Facebook</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold">{CONTACT_EMAIL}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
