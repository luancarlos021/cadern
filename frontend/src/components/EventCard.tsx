import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface Event {
  documentId: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image?: { url: string };
  slug: string;
}

export function EventCard({ event }: { event: Event }) {
  const eventDate = new Date(event.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleString('pt-BR', { month: 'short' });

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full border border-zinc-100">
      <Link href={`/eventos/${event.documentId}`} className="relative h-48 block overflow-hidden">
        {event.image?.url ? (
          <img
            src={`http://192.168.0.13:1337${event.image.url}`}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-primary/10 flex items-center justify-center">Sem imagem</div>
        )}
      </Link>

      <div className="p-4 flex flex-col grow gap-3">
        <div className="flex gap-4">
          <div className="flex flex-col items-center justify-center bg-primary/5 p-2 rounded text-center min-w-15">
            <span className="text-2xl font-bold text-primary">{day}</span>
            <span className="text-sm uppercase text-primary/70">{month}</span>
          </div>
          <h3 className="font-bold text-lg text-primary leading-tight">{event.title}</h3>
        </div>

        <div className="text-sm text-zinc-600 flex items-center gap-2">
          <Calendar size={16} className="text-accent" />
          <span>{event.time}</span>
        </div>
        {event.location && (
          <div className="text-sm text-zinc-600 flex items-center gap-2">
            <MapPin size={16} className="text-accent" />
            <span className="truncate">{event.location}</span>
          </div>
        )}

        <Link href={`/eventos/${event.documentId}`} className="mt-auto w-full text-center bg-accent text-white py-2 rounded font-bold hover:bg-accent/90 transition flex items-center justify-center gap-2">
          Ver evento <ArrowRight size={20} weight="light" />
        </Link>
      </div>
    </div>
  );
}
