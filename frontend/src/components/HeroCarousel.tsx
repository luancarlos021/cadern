"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Banner {
  documentId: string;
  title: string;
  link: string;
  image?: { url: string };
  type: string;
}

export function HeroCarousel({ banners }: { banners: Banner[] }) {
  const [api, setApi] = React.useState<any>();
  const [current, setCurrent] = React.useState(0);
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false }) // stopOnInteraction: false para continuar passando
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  if (!banners || banners.length === 0) return null;

  return (
    <Carousel
      opts={{ loop: true }}
      plugins={[plugin.current]}
      setApi={setApi}
      className="w-full relative"
    >
      <CarouselContent className="h-100 md:h-125 lg:h-150">
        {banners.map((banner) => (
          <CarouselItem key={banner.documentId} className="h-full relative">
            <Link href={banner.link} className="block h-full w-full relative">
              <div className="absolute inset-0 bg-primary/20 z-10" />

              <div className="absolute inset-0 flex items-center justify-center z-20 p-6">
                <h2 className="text-white font-bold text-4xl md:text-6xl text-center drop-shadow-lg">
                  {/* {banner.title} */}
                </h2>
              </div>

              {banner.image?.url ? (
                <img
                  src={`http://192.168.0.13:1337${banner.image.url}`}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-primary/10">
                  <span className="text-primary/50 text-2xl font-bold">{banner.title}</span>
                </div>
              )}
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-30">
        {banners.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full transition-all border border-white",
              current === index ? "bg-white w-8" : "bg-transparent"
            )}
            onClick={() => api?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </Carousel>
  );
}
