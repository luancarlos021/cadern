import { getUpcomingEvents } from "@/services/events";
import { EventHighlightSlider } from "@/components/EventHighlightSlider";
import { EventCard } from "@/components/EventCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Pagination } from "@/components/Pagination";

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 9;

  const eventsData = await getUpcomingEvents(currentPage, pageSize);
  const events = eventsData.data || [];
  const pageCount = eventsData.meta?.pagination?.pageCount || 1;

  // Destaques (apenas os primeiros para o slider)
  const highlights = events.slice(0, 5);

  return (
    <main className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 mb-12">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Eventos" }]} />
        <h1 className="text-4xl font-bold text-primary">Próximos Eventos</h1>
      </div>

      <EventHighlightSlider events={highlights} />

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary mb-8">Eventos</h2>

        {events.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event: any) => (
                <EventCard key={event.documentId} event={event} />
              ))}
            </div>
            <Pagination page={currentPage} pageCount={pageCount} />
          </>
        ) : (
          <p className="text-zinc-500">Nenhum evento agendado.</p>
        )}
      </section>
    </main>
  );
}
