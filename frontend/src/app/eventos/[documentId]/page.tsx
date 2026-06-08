import { getEventByDocumentId } from "@/services/events";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Calendar, MapPin, Share2 } from "lucide-react";

export default async function EventPage({ params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;
  const event = await getEventByDocumentId(documentId);

  if (!event) notFound();

  return (
    <article className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Eventos", href: "/eventos" },
          { label: event.title }
        ]} />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-8">
              {event.image?.url && (
                <img src={`http://192.168.0.13:1337${event.image.url}`} alt={event.title} className="w-full h-80 object-cover" />
              )}
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <h1 className="text-4xl font-bold text-primary">{event.title}</h1>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-zinc-100 rounded-full"><Share2 /></button>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-8 text-zinc-600 border-b pb-6">
                <div className="flex items-center gap-2"><Calendar className="text-accent" /> {event.date} - {event.time}</div>
                <div className="flex items-center gap-2"><MapPin className="text-accent" /> {event.location}</div>
              </div>

              <div className="prose prose-zinc max-w-none whitespace-pre-line">
                <h3 className="text-xl font-bold mb-4">Informações</h3>
                <p>{event.content}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-24">
              <h3 className="font-bold text-lg mb-4">Inscrições</h3>
              <div className="border rounded-lg p-4 mb-4">
                <p className="font-semibold">{event.title}</p>
                <p className="text-accent font-bold text-xl mt-2">Gratuito</p>
              </div>
              <button className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary/90 transition">
                Fazer inscrição
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
