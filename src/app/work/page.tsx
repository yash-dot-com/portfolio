import type { Metadata } from "next";
import { WorkIndex } from "@/components/work-index";
export const metadata: Metadata = {
  title: "Work · Yash Sonalekar",
  description:
    "Backend systems, agentic products, and engineering work by Yash Sonalekar.",
};
export default function WorkPage() {
  return <WorkIndex />;
}
