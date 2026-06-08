import Image from "next/image";

interface AboutProps {
  description: string;
  image: any;
}

export function AboutSection({ description, image }: AboutProps) {
  return (
    <section className="container mx-auto px-4 py-16 flex flex-col gap-8">
      <div className="text-center">
        <p className="text-zinc-600 text-lg leading-relaxed max-w-3xl mx-auto">{description}</p>
      </div>
      {image?.url && (
        <div className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-180 w-full max-w-4xl mx-auto">
          <img
            src={`http://192.168.0.13:1337${image.url}`}
            alt="Sobre a Igreja"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
