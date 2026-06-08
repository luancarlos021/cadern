import { getMinistryByDocumentId } from "@/services/ministries";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BlocksRenderer } from "@/components/BlocksRenderer";
import { Phone, Mail } from "lucide-react";

export default async function MinistryDetailPage({ params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;
  const ministry = await getMinistryByDocumentId(documentId);

  if (!ministry) notFound();

  return (
    <article className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Ministérios", href: "/ministerios" },
          { label: ministry.name }
        ]} />

        {/* Banner */}
        <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-2xl shadow-md mb-8">
          {ministry.image?.url ? (
            <img
              src={`http://192.168.0.13:1337${ministry.image.url}`}
              alt={ministry.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-primary/20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Conteúdo Centralizado */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <h1 className="text-4xl font-bold text-primary mb-6">{ministry.name}</h1>

          <div className="prose prose-zinc max-w-none text-zinc-700 text-lg leading-relaxed mb-12">
            <BlocksRenderer content={ministry.content} />
          </div>

          {/* Rodapé do Ministério */}
          <section className="border-t pt-8">
            <h4 className="font-bold text-primary mb-4">Responsáveis:</h4>
            <div className="bg-zinc-50 p-6 rounded-xl">
              <p className="font-bold text-lg mb-4">{ministry.coordinators}</p>
              <div className="flex flex-col gap-3">
                {ministry.phone && (
                  <a href={`tel:${ministry.phone}`} className="flex items-center gap-3 text-primary hover:text-accent transition">
                    <Phone size={24} /> {ministry.phone}
                  </a>
                )}
                {ministry.email && (
                  <a href={`mailto:${ministry.email}`} className="flex items-center gap-3 text-primary hover:text-accent transition">
                    <Mail size={24} /> {ministry.email}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
