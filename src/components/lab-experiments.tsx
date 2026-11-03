"use client";
import {
  Check,
  Database,
  Layers,
  RotateCcw,
  ScanLine,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { PreviewLink as Link } from "@/components/preview-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stages = [
  "Explore the user flow",
  "Inspect network & API signals",
  "Collect visual evidence",
  "Hand off to the coding agent",
];
export function LabExperiments() {
  const [requests, setRequests] = useState(0);
  const [cadence, setCadence] = useState("daily");
  const [step, setStep] = useState(-1);
  return (
    <div className="lab-grid">
      <article className="lab-card" id="cache">
        <div className="lab-surface cache-surface">
          <span className="model-label">interactive model / caching</span>
          <div className="cache-flow">
            <div>
              <Layers size={25} />
              <span>request</span>
            </div>

            <div className={requests > 1 ? "node-active" : ""}>
              <Database size={25} />
              <span>cache</span>
            </div>

            <div className={requests === 1 ? "node-active" : ""}>
              <Database size={25} />
              <span>database</span>
            </div>
          </div>
          <code className="cache-output" aria-live="polite">
            {requests === 0
              ? "GET /answer: ready"
              : requests === 1
                ? "cache miss: fetch and store value"
                : "cache hit: return stored value"}
          </code>
          <div className="lab-actions">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setRequests((n) => n + 1)}
            >
              Send request
            </Button>
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="Clear cache model"
              onClick={() => setRequests(0)}
            >
              <RotateCcw size={14} />
            </Button>
          </div>
        </div>
        <div className="lab-caption">
          <h2>cache layers</h2>
          <Link href="/projects/bites">from Bites</Link>
        </div>
        <p className="lab-description">
          A small model of a read-through cache. The first request fills it; the
          next can use the stored value.
        </p>
      </article>
      <article className="lab-card" id="scheduler">
        <div className="lab-surface schedule-surface">
          <span className="model-label">interactive model / scheduling</span>
          <code className="cron-expression">
            {cadence === "daily" ? "0 10 * * *" : "0 * * * *"}
          </code>
          <span className="cron-caption" aria-live="polite">
            {cadence === "daily"
              ? "every day, at 10:00"
              : "every hour, on the hour"}
          </span>
          <div className="schedule-track">
            <span>trigger</span>

            <Workflow size={22} />

            <span>run agent</span>
          </div>
          <div className="lab-actions">
            <Button
              size="sm"
              variant={cadence === "daily" ? "secondary" : "ghost"}
              aria-pressed={cadence === "daily"}
              onClick={() => setCadence("daily")}
            >
              Daily
            </Button>
            <Button
              size="sm"
              variant={cadence === "hourly" ? "secondary" : "ghost"}
              aria-pressed={cadence === "hourly"}
              onClick={() => setCadence("hourly")}
            >
              Hourly
            </Button>
          </div>
        </div>
        <div className="lab-caption">
          <h2>scheduled agents</h2>
          <Link href="/projects/kraby">from Kraby</Link>
        </div>
        <p className="lab-description">
          Recurring work for an agent. A cron expression makes the schedule
          explicit.
        </p>
      </article>
      <article className="lab-card verification-card" id="verification">
        <div className="lab-surface verification-surface">
          <span className="model-label">interactive model / verification</span>
          <div className="verification-steps">
            {stages.map((stage, index) => (
              <div
                key={stage}
                className={`verification-step ${index <= step ? "is-verified" : ""}`}
              >
                <span>
                  {index <= step ? <Check size={14} /> : `0${index + 1}`}
                </span>
                <span>{stage}</span>
              </div>
            ))}
          </div>
          <div className="lab-actions">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setStep((n) => (n >= 3 ? -1 : n + 1))}
            >
              {step < 0
                ? "Walk through the loop"
                : step === 3
                  ? "Reset walkthrough"
                  : "Next step"}
              <ScanLine size={14} />
            </Button>
            <output className="step-count">{step + 1} / 4</output>
          </div>
        </div>
        <div className="lab-caption">
          <h2>verification loop</h2>
          <Badge variant="secondary">Top 5 · FlytBase</Badge>
        </div>
        <p className="lab-description">
          A walkthrough of our QA agent’s approach: observe behavior, gather
          evidence, and make the handoff actionable.
        </p>
        <Link href="/projects/qa-agent" className="quiet-link">
          Read about the project
        </Link>
      </article>
      <aside className="lab-notes">
        <h2>currently exploring</h2>
        <p>
          AI infrastructure, AIOps, and the systems that help agents run
          reliably.
        </p>
        <Accordion type="single" collapsible>
          <AccordionItem value="about">
            <AccordionTrigger>About these experiments</AccordionTrigger>
            <AccordionContent>
              These are small, local interactive models of ideas from my
              projects. They explain the concepts; they do not run a database,
              schedule background work, or test an external application.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Link href="/blogs" className="quiet-link">
          Notes as I learn
        </Link>
      </aside>
    </div>
  );
}
