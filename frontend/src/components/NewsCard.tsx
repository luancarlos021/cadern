import Link from "next/link";

interface News {
  documentId: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  image?: { url: string };
  slug: string;
}

export function NewsCard({ news }: { news: News }) {
  const date = new Date(news.publishedAt);
  const day = date.getDate();
  const month = date.toLocaleString('pt-BR', { month: 'short' });

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full border border-zinc-100">
      <Link href={`/noticias/${news.slug}`} className="relative h-48 block overflow-hidden">
        {news.image?.url ? (
          <img
            src={`http://192.168.0.13:1337${news.image.url}`}
            alt={news.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-primary/10 flex items-center justify-center">Sem imagem</div>
        )}
        {/* Date Badge */}
        <div className="absolute top-2 left-2 bg-white/90 p-2 rounded text-center min-w-15">
          <span className="block text-2xl font-bold text-primary">{day}</span>
          <span className="block text-sm uppercase text-primary/70">{month}</span>
        </div>
      </Link>

      <div className="p-4 flex flex-col grow gap-3">
        <h3 className="font-bold text-lg text-primary leading-tight">{news.title}</h3>
        <p className="text-zinc-600 text-sm line-clamp-3">{news.excerpt}</p>

        <Link href={`/noticias/${news.slug}`} className="mt-auto w-full text-center border border-accent text-accent py-2 rounded font-bold hover:bg-accent hover:text-white transition">
          Ler notícia
        </Link>
      </div>
    </div>
  );
}
