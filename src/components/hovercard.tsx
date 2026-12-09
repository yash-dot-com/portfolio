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
  result?: string;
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
          <AccordionTrigger
            className="event-expand"
            data-interface-sound="disclosure"
          >
            <span className="event-name">{event.eventName}</span>
            <span className="row-rule" aria-hidden="true" />
            {event.result && (
              <Badge variant="secondary" className="event-result">
                {event.result}
              </Badge>
            )}
            <span className="sr-only">Show details</span>
          </AccordionTrigger>
          <AccordionContent className="event-details">
            {event.description && <p>{event.description}</p>}
            {event.linkToLinkedIn && (
              <PreviewLink
                href={event.linkToLinkedIn}
                target="_blank"
                rel="noreferrer"
                className="event-post-link"
              >
                See the LinkedIn post
              </PreviewLink>
            )}
            {event.linkToX && (
              <PreviewLink
                href={event.linkToX}
                target="_blank"
                rel="noreferrer"
                className="event-post-link"
              >
                See the X post
              </PreviewLink>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
