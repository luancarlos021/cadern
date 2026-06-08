import { NewsCard } from "./NewsCard";
import { SectionHeader } from "./SectionHeader";

export function NewsSection({ news }: { news: any[] }) {
  if (!news || news.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeader
        title="Notícias"
        linkHref="/noticias"
        linkText="Ver todas as notícias"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((item: any) => (
          <NewsCard key={item.documentId} news={item} />
        ))}
      </div>
    </section>
  );
}
