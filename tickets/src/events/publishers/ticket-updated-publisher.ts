import { Publisher, Subjects, TicketUpdatedEvent } from "@bookdd/common";

export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
  subject: Subjects.TicketUpdated = Subjects.TicketUpdated;
}
