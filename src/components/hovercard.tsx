import { PreviewLink } from "@/components/preview-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

type Participation = {
  eventName: string;
  description: string;
  linkToLinkedIn?: string;
  linkToX: string;
  type: string;
};

export function ParticipationSection({
  participation,
}: {
  participation: Participation[];
}) {
  return (
    <Accordion type="single" collapsible className="event-list">
      {participation.map((event, index) => (
        <AccordionItem
          key={event.eventName}
          value={`item-${index}`}
          className="event-row"
        >
          <div className="event-row-header">
            {event.linkToLinkedIn ? (
              <PreviewLink
                href={event.linkToLinkedIn}
                target="_blank"
                rel="noreferrer"
                className="event-name"
              >
                {event.eventName}
              </PreviewLink>
            ) : (
              <h3 className="event-name">{event.eventName}</h3>
            )}
            <div className="event-row-actions">
              <Badge variant="secondary">{event.type}</Badge>
              <AccordionTrigger className="event-expand">
                <span className="sr-only">Show details</span>
              </AccordionTrigger>
            </div>
          </div>
          <AccordionContent className="event-details">
            {event.description && <p>{event.description}</p>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
