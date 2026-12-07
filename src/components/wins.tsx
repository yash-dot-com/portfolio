import { ArrowUpRight } from "lucide-react";
import { MilestonePreview } from "@/components/milestone-preview";
import { PreviewLink as Link } from "@/components/preview-link";
import { PreviewLinkGroup } from "@/components/preview-link-group";

const wins = [
  {
    name: "OpenAI DevDay Community Hackathon, Pune",
    detail: "Pramanik · autonomous voice agents",
    result: "3rd place",
    post: "https://lnkd.in/p/d_7n_Xeh",
  },
  {
    name: "FlytBase · Tireless Hand Challenge",
    detail: "Autonomous end-to-end QA agent",
    result: "Top 5",
    post: "https://lnkd.in/p/d9mDw3Zn",
  },
  {
    name: "Neurathon 2025",
    detail: "INNS · PCCoE, Pune",
    result: "Runner-up",
  },
];

export function Wins() {
  return (
    <section className="index-section" id="wins" aria-labelledby="wins-heading">
      <h2 id="wins-heading">wins &amp; milestones</h2>
      <PreviewLinkGroup className="milestone-list">
        {wins.map((win) => (
          <MilestonePreview
            key={win.name}
            title={win.name}
            badge={win.result}
            description={win.detail}
            href={win.post}
          />
        ))}
      </PreviewLinkGroup>
      <Link href="/events" className="quiet-link">
        All hackathons &amp; events
        <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </section>
  );
}
