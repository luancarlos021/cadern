import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export function Pagination({ page, pageCount }: { page: number; pageCount: number }) {
  return (
    <div className="flex justify-center items-center gap-4 mt-12">
      <Link
        href={`/eventos?page=${page - 1}`}
        className={`p-2 rounded-full border ${page <= 1 ? "opacity-50 pointer-events-none" : "hover:bg-primary/10"}`}
      >
        <ArrowLeft size={20} />
      </Link>
      <span className="font-bold text-primary">Página {page} de {pageCount}</span>
      <Link
        href={`/eventos?page=${page + 1}`}
        className={`p-2 rounded-full border ${page >= pageCount ? "opacity-50 pointer-events-none" : "hover:bg-primary/10"}`}
      >
        <ArrowRight size={20} />
      </Link>
    </div>
  );
}
