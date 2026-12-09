import { AnimatedBackLink } from "@/components/animated-back-link";
import { ContactLinks } from "@/components/contact-links";
import { SoundToggle } from "@/components/interface-sound";
import { PreviewLink as Link } from "@/components/preview-link";

export function BackLink({ href, label }: { href: string; label: string }) {
  return <AnimatedBackLink href={href} label={label} />;
}

export function NotebookFooter() {
  return (
    <footer className="notebook-footer">
      <Link href="/" className="footer-name">
        yash sonalekar
      </Link>
      <div className="notebook-footer-controls">
        <ContactLinks />
        <SoundToggle />
      </div>
    </footer>
  );
}
