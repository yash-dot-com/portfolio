import type { Metadata } from "next";
import { ParticipationSection } from "@/components/hovercard";
import { BackHome, NotebookFooter } from "@/components/notebook";
import { participation } from "@/lib/participation";

export const metadata: Metadata = {
  title: "Hackathons & events · Yash Sonalekar",
};

export default function EventsPage() {
  return (
    <main className="reading-page page-width events-page">
      <BackHome />
      <p className="eyebrow">Outside the editor</p>
      <h1>Hackathons & events</h1>
      <p className="page-lead">
        I love to attend tech events, hackathons & conferences! Here are a few
        I&apos;ve been a part of.
      </p>
      <div className="events-list">
        <ParticipationSection participation={participation} />
      </div>
      <NotebookFooter />
    </main>
  );
}
