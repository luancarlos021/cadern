import { EventCard } from "./EventCard";
import { SectionHeader } from "./SectionHeader";

export function EventSection({ events }: { events: any[] }) {
  if (!events || events.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeader
        title="Eventos"
        linkHref="/eventos"
        linkText="Ver todos os eventos"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event: any) => (
          <EventCard key={event.documentId} event={event} />
        ))}
      </div>
    </section>
  );
}
