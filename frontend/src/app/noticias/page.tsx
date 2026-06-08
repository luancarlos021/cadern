import { getLatestPosts } from "@/services/blog";
import { NewsCard } from "@/components/NewsCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Pagination } from "@/components/Pagination";

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 9;

  const postsData = await getLatestPosts(currentPage, pageSize);
  const posts = postsData.data || [];
  const pageCount = postsData.meta?.pagination?.pageCount || 1;

  return (
    <main className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 mb-12">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Notícias" }]} />
        <h1 className="text-4xl font-bold text-primary">Notícias</h1>
      </div>

      <section className="container mx-auto px-4">
        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post: any) => (
                <NewsCard key={post.documentId} news={post} />
              ))}
            </div>
            <Pagination page={currentPage} pageCount={pageCount} />
          </>
        ) : (
          <p className="text-zinc-500">Nenhuma notícia publicada.</p>
        )}
      </section>
    </main>
  );
}
