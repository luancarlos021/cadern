import Link from "next/link";

interface Banner {
  documentId: string;
  title: string;
  link: string;
  image?: { url: string }; // Tornamos opcional com ?
  type: string;
}

export function Banner({ banners }: { banners: Banner[] }) {
  if (!banners || banners.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {banners.map((banner) => (
          <Link key={banner.documentId} href={banner.link} className="block group overflow-hidden rounded-2xl h-64 relative bg-primary/10 shadow-md hover:shadow-xl transition-all duration-300">
            {banner.image?.url ? (
              <img
                src={`http://192.168.0.13:1337${banner.image.url}`}
                alt={banner.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-primary/50 text-sm">Sem imagem</div>
            )}
            <div className="absolute inset-0 bg-primary/40 flex items-center justify-center p-6">
              <span className="text-white font-bold text-2xl text-center leading-tight drop-shadow-md">{banner.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
