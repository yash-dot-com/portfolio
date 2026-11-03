import type { Metadata } from "next";
import { LabExperiments } from "@/components/lab-experiments";
import { BackHome, NotebookFooter } from "@/components/notebook";
export const metadata: Metadata = {
  title: "Lab · Yash Sonalekar",
  description: "Small experiments in backends, infrastructure, and agents.",
};
export default function LabPage() {
  return (
    <main className="notebook-page lab-width">
      <BackHome />
      <header className="notebook-page-heading">
        <h1>lab</h1>
        <p>Small experiments in backends, infrastructure, and agents.</p>
      </header>
      <LabExperiments />
      <NotebookFooter />
    </main>
  );
}
