"use client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import * as React from "react";

export function EventHighlightSlider({ events }: { events: any[] }) {
  const plugin = React.useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));
  if (!events || events.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-8">
      <Carousel opts={{ loop: true }} plugins={[plugin.current]} className="w-full">
        <CarouselContent>
          {events.map((event) => (
            <CarouselItem key={event.documentId} className="md:basis-1/2 lg:basis-1/3">
              <Link href={`/eventos/${event.documentId}`} className="block group">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                  {event.image?.url ? (
                    <img src={`http://192.168.0.13:1337${event.image.url}`} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">Sem imagem</div>
                  )}
                </div>
                <div className="px-2">
                  <p className="text-accent font-medium text-sm">{event.date} • {event.time}</p>
                  <h2 className="text-xl font-bold text-primary group-hover:text-accent transition">{event.title}</h2>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
