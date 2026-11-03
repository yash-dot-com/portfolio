import type { Metadata } from "next";
import { WorkIndex } from "@/components/work-index";
export const metadata: Metadata = { title: "Projects · Yash Sonalekar" };
export default function ProjectsPage() {
  return <WorkIndex />;
}
