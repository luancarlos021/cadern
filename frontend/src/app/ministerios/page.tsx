import { getMinistries } from "@/services/ministries";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MinistriesList } from "@/components/MinistriesList";
import { Pagination } from "@/components/Pagination";

export default async function MinistriesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 9;

  const ministriesData = await getMinistries(currentPage, pageSize);
  const ministries = ministriesData.data || [];
  const pageCount = ministriesData.meta?.pagination?.pageCount || 1;

  return (
    <main className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Ministérios" }]} />
        <h1 className="text-4xl font-bold mb-8 text-primary">Nossos Ministérios</h1>

        <MinistriesList ministries={ministries} />

        {pageCount > 1 && (
          <Pagination page={currentPage} pageCount={pageCount} />
        )}
      </div>
    </main>
  );
}
