import type { Metadata } from "next";
import { ParticipationSection } from "@/components/hovercard";
import { BackLink, NotebookFooter } from "@/components/notebook";
import { participation } from "@/lib/participation";

export const metadata: Metadata = {
  title: "Hackathons & events · Yash Sonalekar",
};

export default function EventsPage() {
  return (
    <main className="notebook-page work-width events-page">
      <header className="notebook-page-heading">
        <div className="detail-toolbar">
          <BackLink href="/#wins" label="Back to wins and milestones" />
        </div>
        <h1>Hackathons &amp; events</h1>
        <p>A few places I have built, competed, learned, and contributed.</p>
      </header>
      <section className="index-section" aria-label="Events and participation">
        <ParticipationSection participation={participation} />
      </section>
      <NotebookFooter />
    </main>
  );
}
